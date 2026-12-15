(function(window){
// SAIMAP Psicología · Psicofarmacología
// Contenido alineado con el temario SAIMAP «Psicofarmacología» (v1.0, diciembre de 2026).
window.COURSE = {
  id: "psicofarmacologia",
  title: "Psicofarmacología",
  short: "Psicofarmacología",
  area: "Bases biológicas",
  rutas: { grado: { curso: 3 }, pir: { bloque: "Psicobiología y psicofarmacología" } },
  temario: "Psicofarmacologia_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Qué son los psicofármacos y de dónde vienen", from: 1, to: 2 },
    { n: 2, t: "Cómo se sabe si un fármaco funciona", from: 3, to: 4 },
    { n: 3, t: "Cómo actúa un psicofármaco: circuitos, receptores y organismo", from: 5, to: 8 },
    { n: 4, t: "Fármacos para la depresión y el trastorno bipolar", from: 9, to: 10 },
    { n: 5, t: "Miedo, preocupación y noches en vela", from: 11, to: 12 },
    { n: 6, t: "Antipsicóticos: calmar el ruido sin apagar a la persona", from: 13, to: 13 },
    { n: 7, t: "Cerebros que se forman y cerebros que envejecen", from: 14, to: 15 },
    { n: 8, t: "Adicciones: cuando una sustancia toma el mando", from: 16, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Psicofarmacología · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "El lugar de los fármacos en el trabajo del psicólogo", cap: 1, pir: "media", mods: [
  { t: "Un campo entre la química y la conducta",
    tip: "La psicofarmacología estudia los fármacos que modifican el ánimo, el pensamiento, la percepción y la conducta. Tiene una vertiente clínica, que busca tratamientos, y otra experimental, que usa los fármacos como herramientas para entender el cerebro. Que un fármaco alivie un síntoma no demuestra que la causa sea la falta de lo que aporta: deducirlo es el argumento ex juvantibus.",
    v: [
      "Farmacología=Estudio de la interacción de las sustancias químicas con los seres vivos",
      "Neurofarmacología=Rama dedicada a los fármacos que actúan sobre el sistema nervioso",
      "Psicofarmacología=Estudio de los fármacos que modifican ánimo, cognición, percepción y conducta",
      "Principio activo=Molécula responsable del efecto de un medicamento",
      "Excipiente=Sustancia sin acción terapéutica que da forma al preparado",
      "Denominación común (DCI)=Nombre internacional de la molécula, distinto de la marca",
      "Argumento ex juvantibus=Inferir la causa de un trastorno a partir del remedio que lo alivia",
      "Farmacología conductual=Heredera del condicionamiento operante que estudia efectos sobre la conducta"
    ],
    g: [
      "La levodopa es un fármaco neurológico que puede provocar ___.|alucinaciones|convulsiones|hemorragias",
      "El valproato nació como antiepiléptico y hoy trata también la ___.|manía|demencia|acatisia",
      "La frontera entre fármaco y droga no está en la ___, sino en el uso, la dosis, la vía y el contexto.|química|intención|legalidad",
      "La vertiente ___ usa los fármacos como herramientas para entender el cerebro.|experimental|clínica|industrial",
      "La fluoxetina es una ___, no una marca registrada.|denominación común|forma farmacéutica|marca genérica"
    ],
    tf: [
      "La neurofarmacología incluye analgésicos, antiepilépticos y antiparkinsonianos.|V",
      "Si un fármaco que aumenta la serotonina mejora la depresión, queda demostrado que la causa era la falta de serotonina.|F|Es un argumento ex juvantibus: la eficacia de un remedio no prueba la causa del problema.",
      "Medicamento y principio activo son términos equivalentes.|F|El medicamento es el preparado autorizado: principio activo más excipientes, en una forma y dosis concretas.",
      "La ketamina es a la vez un anestésico y una sustancia de abuso.|V"
    ],
    q: [
      "«El ácido acetilsalicílico quita el dolor de cabeza, luego el dolor se debe a un déficit de aspirina». ¿Qué ilustra esta frase?|Un argumento ex juvantibus|Un caso de efecto nocebo|Una regresión a la media|Infiere la causa a partir del remedio. Es el mismo error que deducir un déficit de serotonina de la eficacia de un ISRS.",
      "Un equipo bloquea un receptor en ratas, observa que empeora la memoria y deduce que ese receptor participa en ella. ¿Qué vertiente representa?|Psicofarmacología experimental|Psicofarmacología clínica|Farmacovigilancia activa|Usa el fármaco como herramienta para entender el cerebro, no para tratar un trastorno.",
      "¿Por qué conviene aprender los fármacos por su denominación común?|Una molécula puede tener muchas marcas|Las marcas cambian de molécula cada año|La marca no figura nunca en el prospecto|Una misma molécula puede tener decenas de marcas. Quien aprende por marcas aprende varias veces lo mismo.",
      "¿Qué define mejor el campo de la psicofarmacología?|La pregunta por la conducta y la experiencia|El tipo de molécula que se administra|La especialidad del médico que receta|Importa menos la molécula que la pregunta: qué cambia en la conducta y la experiencia al cambiar la química cerebral."
    ],
    inc: [
      "Sobre los términos básicos|El excipiente es la molécula responsable del efecto|La DCI es el nombre internacional de la molécula|El nombre comercial es una marca registrada|El excipiente da forma al preparado y carece de acción terapéutica. El efecto se debe al principio activo."
    ],
    seq: [], cls: [] },
  { t: "Ordenar los psicofármacos: por uso o por mecanismo",
    tip: "Clasificar por la indicación es cómodo, pero engañoso: los antidepresivos tratan también la ansiedad, y los antipsicóticos, la manía. El sistema ATC de la OMS reúne los psicofármacos en la letra N. La nomenclatura NbN nombra cada fármaco por su diana y su modo de acción, aunque conocer la diana no equivale a saber por qué funciona.",
    v: [
      "ATC=Clasificación de la OMS por órgano, uso terapéutico y grupo químico",
      "NbN=Nomenclatura que nombra los fármacos por su diana y su modo de acción",
      "N05A=Código de los antipsicóticos, donde figura también el litio",
      "N05B=Código que reúne los ansiolíticos",
      "N06A=Código que reúne los antidepresivos",
      "Psicoactiva=Cualquier sustancia que altera la actividad mental, incluido el café",
      "Psicotrópico=Término con sentido legal: sustancia sometida a control internacional",
      "Terminación -azepam=Pista que suele indicar una benzodiacepina"
    ],
    g: [
      "En la clasificación ATC, el litio figura dentro del grupo de los ___.|antipsicóticos|antidepresivos|ansiolíticos",
      "Los psicofármacos están en la letra ___ de la clasificación ATC.|N|P|S",
      "La terminación -triptilina suele indicar un ___.|tricíclico|antipsicótico|hipnótico",
      "La ___ acaba como la fluoxetina, pero se usa en el TDAH.|atomoxetina|paroxetina|risperidona",
      "Según la NbN, la sertralina se describe como un ___ de la recaptación de serotonina.|inhibidor|agonista|liberador"
    ],
    tf: [
      "Los antidepresivos son el tratamiento farmacológico de elección en la mayoría de los trastornos de ansiedad.|V",
      "La nomenclatura NbN agrupa los fármacos según el trastorno que tratan.|F|La NbN sustituye la indicación por la diana y el modo de acción.",
      "Recibir un antipsicótico implica tener un trastorno psicótico.|F|También se usan en la manía y como potenciadores en la depresión.",
      "Las benzodiacepinas figuran en las listas internacionales de control.|V"
    ],
    q: [
      "Una paciente con pánico lee «antidepresivo» en su receta y cree que le ocultan un diagnóstico. ¿Qué nomenclatura evitaría mejor la confusión?|La NbN|La ATC|La clasificación por indicación|La NbN lo llamaría inhibidor de la recaptación de serotonina, sin aludir a la depresión. La ATC mantiene el uso terapéutico.",
      "¿Qué limitación tiene la nomenclatura NbN?|Conocer la diana no explica la eficacia|Ignora por completo el modo de acción|Obliga a usar nombres comerciales|Saber sobre qué actúa un fármaco no equivale a saber por qué funciona.",
      "¿Qué pista da la terminación -peridona?|Apunta a un antipsicótico|Apunta a un ansiolítico|Apunta a un estimulante|Es el caso de la risperidona. Las terminaciones orientan, pero no son infalibles.",
      "Al repasar la lista de medicamentos de un paciente, ¿qué dato suele ser el más revelador?|Para qué cree que toma cada uno|El color y la forma de cada comprimido|El precio de cada envase en farmacia|Es habitual encontrar a quien toma un antipsicótico «para dormir» sin saberlo, o dos marcas de la misma molécula."
    ],
    inc: [
      "Sobre las clasificaciones|La ATC sitúa el litio entre los antidepresivos|La NbN nombra la diana y el modo de acción|La clasificación por indicación resulta engañosa|El litio aparece como N05AN, dentro de los antipsicóticos, aunque se use como estabilizador del ánimo."
    ],
    seq: [],
    cls: [ "Grupo según la indicación principal|Antidepresivos: sertralina; venlafaxina|Ansiolíticos e hipnóticos: lorazepam; zolpidem|Antipsicóticos: risperidona; clozapina" ] },
  { t: "Qué puede y qué no puede hacer un psicólogo",
    tip: "En España los psicólogos no prescriben, no modifican dosis y no retiran medicación. Sí reconocen efectos, informan, favorecen la adherencia, detectan riesgos y se coordinan con el resto del equipo. Muchos efectos adversos se parecen a síntomas psicológicos: la acatisia se confunde con ansiedad, y el parkinsonismo, con depresión.",
    v: [
      "Acatisia=Inquietud motora y subjetiva intensa, a menudo debida a antipsicóticos",
      "Parkinsonismo farmacológico=Cara inexpresiva y lentitud que pueden parecer una depresión",
      "Embotamiento emocional=Efecto de un antidepresivo que puede parecer anhedonia",
      "Síndrome de discontinuación=Insomnio y «calambres» al olvidar tomas, que parecen una recaída",
      "Efecto anticolinérgico=Puede causar en una persona mayor una confusión parecida a la demencia",
      "Nuevo México=Primer estado norteamericano que autorizó a prescribir a psicólogos, en 2002",
      "Nota al prescriptor=Texto breve que describe, informa y pregunta sin proponer una dosis",
      "Coordinación=Función que exige el consentimiento del paciente"
    ],
    g: [
      "En España, modificar la dosis de un psicofármaco corresponde al ___.|médico|psicólogo|farmacéutico",
      "Una confusión de tres días en una persona mayor hace pensar en un efecto ___ o sedante.|anticolinérgico|estimulante|antidepresivo",
      "Una nota útil al psiquiatra indica la relación ___ con los cambios de medicación.|temporal|afectiva|causal",
      "Ante la frase «quiero dejar la pastilla», lo primero es explorar el ___.|motivo|diagnóstico|prospecto",
      "Decir «yo que tú lo iría dejando» es una ___ sobre la medicación, aunque no lleve receta.|intervención|observación|evaluación"
    ],
    tf: [
      "El psicólogo español puede pautar una reducción gradual si el paciente lo pide.|F|Ni pauta ni retira medicación: explora el motivo y lo traslada al médico.",
      "El psicólogo puede ser quien más tiempo pasa con el paciente y quien antes detecte un efecto adverso.|V",
      "Como no prescribe, el psicólogo debe evitar hablar de medicación.|F|Puede reconocer efectos, informar dentro de sus competencias, favorecer la adherencia y coordinarse.",
      "En 2026, Vermont y Hawái se sumaron a los estados que autorizan a prescribir a psicólogos con formación específica.|V"
    ],
    q: [
      "Nerea empezó hace una semana un antipsicótico. No puede permanecer sentada y nota la inquietud en las piernas. ¿Qué hay que sospechar?|Acatisia|Ansiedad generalizada|Síntomas negativos|La inquietud en las piernas tras iniciar un antipsicótico orienta a acatisia. Hay que avisar al psiquiatra ese mismo día.",
      "Un paciente que toma un antidepresivo dice: «ya no lloro, pero tampoco me emociona nada». ¿Qué efecto conviene valorar?|Embotamiento emocional|Parkinsonismo|Acatisia|Puede confundirse con anhedonia propia de la depresión. Hay que comentarlo con el prescriptor.",
      "¿Qué nota al psiquiatra es la más adecuada?|Describe lo observado y pide una valoración|Propone bajar la dosis y explica por qué|Recomienda cambiar el fármaco por otro|La nota describe qué, desde cuándo y con qué frecuencia, y pregunta. No propone dosis ni cambios.",
      "Un paciente quiere dejar su antidepresivo. ¿Qué debe hacer el psicólogo en España?|Explorar el motivo y hablar con el médico|Pautar una bajada lenta durante un mes|Decirle que ese tema no le corresponde|No pauta reducciones, pero tampoco ignora la cuestión: explora y coordina."
    ],
    inc: [
      "Sobre las funciones del psicólogo en España|Ajustar la dosis cuando hay efectos adversos|Detectar mezclas peligrosas con alcohol|Informar con rigor dentro de sus competencias|Ajustar la dosis es competencia médica. El psicólogo detecta, informa, acompaña y coordina."
    ],
    seq: [],
    cls: [ "¿Le corresponde al psicólogo en España?|Sí: reconocer efectos adversos; favorecer la adherencia; detectar riesgos|No: prescribir; modificar dosis; retirar medicación" ] },
  { t: "Tomarlo o no tomarlo: la adherencia",
    tip: "La adherencia es el grado en que se toma la medicación según lo acordado con el profesional. Vrijens et al. (2012) distinguen iniciación, implementación y discontinuación. En los trastornos mentales graves la falta de adherencia ronda el 49 %, y puede ser intencional o no intencional. Antes de hablar de resistencia hay que comprobar que el tratamiento se ha tomado.",
    v: [
      "Adherencia=Grado en que se toma la medicación según lo acordado con el profesional",
      "Cumplimiento=Término antiguo que sugería obediencia del paciente",
      "Iniciación=Toma de la primera dosis",
      "Implementación=Seguimiento de la pauta día a día",
      "Discontinuación=Dejar de tomar el fármaco, con o sin acuerdo",
      "No adherencia intencional=Decisión de no tomar la medicación, por miedo o efectos adversos",
      "No adherencia no intencional=Olvidos, desorganización o pautas complicadas",
      "Entrevista motivacional=Recurso indicado cuando hay ambivalencia ante el tratamiento"
    ],
    g: [
      "La falta de adherencia en los trastornos mentales graves ronda el ___.|49 %|19 %|79 %",
      "La balanza entre necesidad percibida y ___ predice la conducta mejor que la gravedad.|preocupaciones|diagnósticos|olvidos",
      "Las preguntas directas sobre la toma suelen ___ la adherencia real.|sobrestimar|subestimar|reflejar",
      "Los inyectables de larga duración se ofrecen como opción, no como ___.|castigo|premio|refuerzo",
      "Quien nunca recogió la receta falla en la ___.|iniciación|implementación|discontinuación"
    ],
    tf: [
      "Retirar la caja de la farmacia no prueba que se tome el fármaco.|V",
      "La falta de adherencia se debe casi siempre a olvidos.|F|También puede ser una decisión: efectos adversos, miedo a la dependencia, estigma o sentirse bien.",
      "Parte de las aparentes resistencias son tratamientos que nunca llegaron a hacerse.|V",
      "Una persona competente no puede rechazar un tratamiento psicofarmacológico.|F|Tiene derecho a rechazarlo. La tarea profesional es que decida bien informada."
    ],
    q: [
      "Iván recoge su medicación y la toma bien los laborables, pero la olvida los fines de semana. ¿Qué fase de la adherencia falla?|La implementación|La iniciación|La discontinuación|Empezó a tomarla y no la ha dejado, pero no sigue la pauta día a día.",
      "¿Qué pregunta obtiene una respuesta más sincera?|«Mucha gente se salta tomas, ¿cuántas se te han pasado?»|«¿Te estás tomando bien la medicación, tal como te mandaron?»|«No te estarás saltando ninguna toma de la medicación, ¿verdad?»|Normalizar los olvidos y preguntar por una cantidad reduce el miedo a ser juzgado.",
      "Una paciente deja el antidepresivo porque teme volverse dependiente. ¿Qué tipo de falta de adherencia es?|Intencional|No intencional|De iniciación|Es una decisión basada en una creencia. No la resuelve un pastillero, sino explorar esa preocupación.",
      "Un tratamiento «no funciona». ¿Qué hay que comprobar antes de hablar de resistencia?|Que se tomó a la dosis y tiempo previstos|Que el paciente aceptaba su diagnóstico|Que la familia estaba de acuerdo con él|Sin dosis ni duración suficientes no puede concluirse que el fármaco haya fracasado."
    ],
    inc: [
      "Sobre la adherencia|El recuento de comprimidos es un método infalible|Avisar de las náuseas iniciales evita abandonos|Asociar la toma a un hábito ayuda a mantenerla|Ningún método de medida es perfecto: ni el recuento, ni la dispensación, ni los cuestionarios."
    ],
    seq: [ "Momentos de la adherencia según Vrijens et al. (2012)|Iniciación>Implementación>Discontinuación" ],
    cls: [ "Motivos de la falta de adherencia|No intencional: olvidos; desorganización; pauta complicada|Intencional: miedo a la dependencia; estigma; efectos adversos" ] }
] },
{ n: 2, t: "Una historia de azar, observación y química", cap: 1, pir: "media", mods: [
  { t: "Antes de 1950: calmar, dormir y sacudir",
    tip: "Antes de 1950 la farmacopea era de sedación: opio, hidrato de cloral, bromuros y, desde 1903, barbitúricos, eficaces pero con un margen de seguridad estrecho. Ante los trastornos graves se usaron terapias biológicas de choque basadas en teorías hoy descartadas. De ellas solo sigue vigente la terapia electroconvulsiva, con anestesia y relajación muscular.",
    v: [
      "Opio=Látex seco de la adormidera, usado durante milenios contra el dolor",
      "Morfina=Principio activo que Sertürner aisló a partir del opio",
      "Rauwolfia serpentina=Planta de la medicina india de la que se aisló la reserpina",
      "Hidrato de cloral=Hipnótico de síntesis obtenido por Liebig e introducido por Liebreich",
      "Barbitúricos=Sedantes dominantes desde 1903, con margen de seguridad estrecho",
      "Malarioterapia=Tratamiento de la parálisis general que valió el Nobel a Wagner-Jauregg",
      "Coma insulínico=Terapia de choque de Sakel, de los años treinta, ya abandonada",
      "Terapia electroconvulsiva=Introducida por Cerletti y Bini en 1938 y todavía vigente"
    ],
    g: [
      "El primer barbitúrico, el ___, apareció en 1903.|barbital|meprobamato|fenobarbital",
      "La lobotomía prefrontal se asocia al nombre de ___.|Moniz|Sakel|Meduna",
      "Meduna creía que la esquizofrenia y la ___ eran incompatibles.|epilepsia|manía|malaria",
      "La malarioterapia se abandonó con la llegada de la ___.|penicilina|clorpromazina|insulina",
      "El ___, sintetizado en 1912, todavía se usa como antiepiléptico.|fenobarbital|cardiazol|barbital"
    ],
    tf: [
      "El hidrato de cloral se extrae de una planta medicinal.|F|Es un producto de laboratorio, obtenido por Liebig en 1832.",
      "La teoría con la que Meduna justificó las convulsiones era falsa.|V",
      "Ninguna de las terapias biológicas anteriores a 1950 sigue en uso.|F|La terapia electroconvulsiva sigue vigente, sobre todo en la depresión grave psicótica o resistente.",
      "En los barbitúricos, la distancia entre la dosis hipnótica y la letal es corta.|V"
    ],
    q: [
      "¿Qué aportó el aislamiento de la morfina a principios del siglo XIX?|Dar una cantidad conocida de principio activo|Eliminar el riesgo de dependencia del opio|Sustituir a los barbitúricos en el insomnio|Hasta entonces el látex contenía cantidades variables. Los barbitúricos llegaron un siglo después.",
      "Una paciente con depresión psicótica resistente recibe hoy una terapia nacida en 1938. ¿Cuál?|La electroconvulsiva|El coma insulínico|La lobotomía|La introdujeron Cerletti y Bini. Hoy se aplica con anestesia y relajación muscular.",
      "¿Qué caracterizaba a los fármacos anteriores a 1950?|Calmaban a cualquiera, con o sin trastorno|Aliviaban síntomas concretos sin sedar|Actuaban sobre una sola diana cerebral|Era una farmacopea de sedación. Lo nuevo de los años cincuenta fue aliviar síntomas sin dormir.",
      "¿Qué método usó Meduna en 1934 para provocar convulsiones?|El cardiazol|La electricidad|La insulina|La electricidad la emplearon Cerletti y Bini en 1938, y la insulina, Sakel para inducir el coma."
    ],
    inc: [
      "Sobre las terapias biológicas|La lobotomía valió el premio Nobel a Cerletti|La malarioterapia trataba la parálisis general|Sakel introdujo el coma insulínico|El Nobel de 1949 fue para Moniz. Cerletti y Bini introdujeron la terapia electroconvulsiva."
    ],
    seq: [ "Terapias biológicas por orden de aparición|Malarioterapia (1917)>Convulsiones con cardiazol (1934)>Lobotomía prefrontal (1935)>Electroconvulsiva (1938)" ],
    cls: [] },
  { t: "La década prodigiosa",
    tip: "Entre 1949 y 1960 nacieron casi todas las familias actuales: el litio de Cade, la clorpromazina de Delay y Deniker, la iproniazida (primer IMAO), la imipramina de Kuhn (primer tricíclico), el haloperidol de Janssen y el clordiazepóxido de Sternbach. Se combinaron observación clínica directa, química en expansión y pocas barreras. La confirmación con ensayos controlados llegó después.",
    v: [
      "John Cade=Psiquiatra australiano que describió el efecto del litio en la manía en 1949",
      "Delay y Deniker=Administraron clorpromazina a personas con psicosis en 1952",
      "Henri Laborit=Cirujano que usó la clorpromazina para potenciar la anestesia",
      "Iproniazida=Antituberculoso que resultó ser el primer antidepresivo IMAO",
      "Imipramina=Primer antidepresivo tricíclico, probado por Roland Kuhn",
      "Haloperidol=Antipsicótico potente sintetizado en 1958 en el laboratorio de Janssen",
      "Clordiazepóxido=Primera benzodiacepina comercializada, obra de Leo Sternbach",
      "Meprobamato=Relajante de 1955, primer superventas de la psiquiatría"
    ],
    g: [
      "Los ensayos del danés ___ dieron respaldo al litio en los años cincuenta.|Schou|Kuhn|Janssen",
      "La iproniazida inhibe la ___, la enzima que degrada las monoaminas.|monoaminooxidasa|acetilcolinesterasa|descarboxilasa",
      "La imipramina se ensayó inicialmente como posible ___.|antipsicótico|antituberculoso|anestésico",
      "Paul Charpentier sintetizó la ___ en diciembre de 1950.|clorpromazina|clozapina|imipramina",
      "Las benzodiacepinas reemplazaron a los ___ por su mayor seguridad en sobredosis.|barbitúricos|tricíclicos|bromuros"
    ],
    tf: [
      "Laborit introdujo la clorpromazina como tratamiento de la psicosis.|F|La usó en anestesia. Quienes la dieron a personas con psicosis fueron Delay y Deniker.",
      "La iproniazida se ensayaba contra la tuberculosis cuando se observó su efecto sobre el ánimo.|V",
      "El informe de Cade sobre el litio incluía un grupo de control con placebo.|F|Describió a diez pacientes con manía, sin grupo de control.",
      "El diazepam llegó después del clordiazepóxido.|V"
    ],
    q: [
      "¿Qué pareja de autor y fármaco es correcta?|Kuhn e imipramina|Cade y haloperidol|Sternbach y litio|Cade se asocia al litio, Janssen al haloperidol y Sternbach al clordiazepóxido.",
      "Unos enfermos de tuberculosis se muestran animados, más de lo que explica su mejoría pulmonar. ¿Qué hallazgo inició esta observación?|El primer IMAO|El primer tricíclico|La primera benzodiacepina|El fármaco era la iproniazida, inhibidor de la monoaminooxidasa.",
      "¿Por qué tardó en extenderse el uso del litio?|Era barato, no patentable y algo tóxico|Era caro y difícil de sintetizar|Carecía de efecto en la manía aguda|No había incentivo comercial y su margen era estrecho. Los ensayos de Schou le dieron respaldo.",
      "¿Qué observó Laborit en sus pacientes quirúrgicos?|Tranquilidad e indiferencia sin dormirse|Sueño profundo y pérdida de memoria|Euforia y aumento de la actividad|Ese efecto llevó a probar la clorpromazina en psiquiatría."
    ],
    inc: [
      "Sobre los hallazgos de los años cincuenta|La imipramina fue el primer IMAO|El haloperidol era más potente que la clorpromazina|El meprobamato se adelantó a las benzodiacepinas|El primer IMAO fue la iproniazida. La imipramina fue el primer tricíclico."
    ],
    seq: [ "Orden de los hallazgos de la década|Litio (Cade)>Clorpromazina en psicosis (Delay y Deniker)>Meprobamato>Haloperidol>Clordiazepóxido" ],
    cls: [] },
  { t: "Cuando el remedio inventó la teoría",
    tip: "Primero llegó el fármaco y después la teoría. De la reserpina, la iproniazida y la imipramina surgió la hipótesis catecolaminérgica de la depresión (Schildkraut, 1965). La correlación entre la dosis clínica de los antipsicóticos y su afinidad por el receptor D2 sostuvo la hipótesis dopaminérgica de la esquizofrenia. Ninguna se mantiene en su forma original, aunque ambas contienen piezas valiosas.",
    v: [
      "Serendipia=Hallazgo valioso e inesperado reconocido por un observador preparado",
      "Reserpina=Alcaloide de la rauwolfia que vacía los depósitos de monoaminas",
      "Hipótesis catecolaminérgica=Teoría de la depresión formulada por Schildkraut en 1965",
      "Carlsson y Lindqvist=Vieron en ratones que los antipsicóticos elevaban metabolitos de catecolaminas",
      "Correlación dosis-afinidad D2=Hallazgo de los grupos de Seeman y de Snyder en los años setenta",
      "Hipótesis dopaminérgica=Teoría de la esquizofrenia apoyada en el bloqueo D2",
      "Psicosis anfetamínica=Cuadro parecido a la esquizofrenia paranoide por un liberador de dopamina",
      "Desequilibrio químico=Metáfora divulgativa que la mayoría de investigadores veía insuficiente"
    ],
    g: [
      "La dosis clínica de cada antipsicótico se correlaciona con su afinidad por el receptor ___.|D2|5-HT2A|M1",
      "La reserpina ___ los depósitos de monoaminas.|vacía|llena|protege",
      "La anfetamina apenas reproduce los síntomas ___ de la esquizofrenia.|negativos|positivos|paranoides",
      "En España, la reforma psiquiátrica se desarrolló sobre todo en los años ___.|ochenta|cincuenta|sesenta",
      "La hipótesis catecolaminérgica de la depresión se asocia a ___.|Schildkraut|Carlsson|Seeman"
    ],
    tf: [
      "La llegada de los antipsicóticos fue la única causa del descenso de ingresados en los manicomios.|F|También pesaron las críticas al manicomio, los costes, los subsidios y las reformas legales.",
      "Según López-Muñoz y Alamo, casi todos los hallazgos combinaron un hecho fortuito y una observación preparada.|V",
      "La hipótesis catecolaminérgica de la depresión fue anterior al descubrimiento de los primeros antidepresivos.|F|Fue al revés: la teoría (1965) se dedujo de los efectos de los fármacos ya conocidos.",
      "La correlación entre dosis clínica y afinidad D2 es uno de los datos más sólidos de la psicofarmacología.|V"
    ],
    q: [
      "Una persona consume grandes cantidades de anfetamina y desarrolla delirios de persecución. ¿Qué hipótesis apoyó esta observación?|La dopaminérgica de la esquizofrenia|La serotoninérgica de la depresión|La glutamatérgica de la esquizofrenia|La anfetamina libera dopamina y los antipsicóticos bloquean su receptor. La conexión es real, pero incompleta.",
      "¿Qué debilidad lógica comparten las primeras teorías bioquímicas?|Deducen la causa a partir del remedio|Se basan solo en estudios genéticos|Ignoran los efectos de los fármacos|Es el argumento ex juvantibus: de que el fármaco ayude no se sigue la causa del trastorno.",
      "¿Qué dedujeron Carlsson y Lindqvist en 1963?|El cerebro parecía compensar un bloqueo|El cerebro dejaba de producir dopamina|El fármaco destruía neuronas del estriado|Vieron más metabolitos de catecolaminas, como si las neuronas respondieran a un bloqueo del receptor.",
      "¿Qué pregunta ayuda a examinar una teoría biológica de un trastorno?|¿Aparece la alteración antes que el trastorno?|¿Se ha patentado el fármaco que la corrige?|¿La conocen los pacientes que lo padecen?|Si aparece después, puede ser consecuencia. También importa medirla en personas sin tratar y provocarla en sanas."
    ],
    inc: [
      "Sobre fármacos y teorías|La reserpina aumenta las monoaminas disponibles|La imipramina inspiró teorías de la depresión|El bloqueo D2 se relaciona con la dosis clínica|La reserpina vacía los depósitos de monoaminas. La iproniazida y la imipramina son las que las aumentan."
    ],
    seq: [], cls: [] },
  { t: "De la selectividad a las nuevas dianas",
    tip: "Desde los años setenta se buscaron moléculas más selectivas. La fluoxetina no superó en eficacia a los tricíclicos, pero se tolera mejor y es mucho menos peligrosa en sobredosis. La clozapina volvió en 1990 con controles de sangre obligatorios. El avance en seguridad ha sido mayor que en eficacia, y solo la última década ha traído dianas distintas.",
    v: [
      "Selectividad=Capacidad de un fármaco de actuar sobre una diana y apenas sobre otras",
      "Fluoxetina=Antidepresivo comercializado en Estados Unidos a finales de 1987",
      "Zimelidina=Inhibidor selectivo retirado por su asociación con el síndrome de Guillain-Barré",
      "Clozapina=Antipsicótico relegado en 1975 tras varios casos de agranulocitosis",
      "Agranulocitosis=Caída grave de las defensas de la sangre",
      "Bala mágica=Imagen de un fármaco que acierta en una sola diana",
      "Escopeta mágica=Imagen de un fármaco que toca varias dianas a la vez",
      "Xanomelina-trospio=Antipsicótico de 2024 que no bloquea directamente la dopamina"
    ],
    g: [
      "La esketamina intranasal actúa sobre el sistema del ___.|glutamato|GABA|litio",
      "El daridorexant es un antagonista de la ___ para el insomnio.|orexina|melatonina|histamina",
      "Los casos de agranulocitosis que relegaron la clozapina se notificaron en ___.|Finlandia|Suiza|Bélgica",
      "Los antipsicóticos atípicos se inspiraron en el perfil de la ___.|clozapina|clorpromazina|reserpina",
      "La clozapina y los tricíclicos son ejemplos de «___ mágicas».|escopetas|balas|llaves"
    ],
    tf: [
      "La fluoxetina es claramente más eficaz que los tricíclicos.|F|La eficacia es similar. La ventaja está en la tolerabilidad y en el menor peligro en sobredosis.",
      "La clozapina se sintetizó a finales de los años cincuenta.|V",
      "Un fármaco más selectivo siempre es más eficaz.|F|La clozapina y los tricíclicos actúan sobre muchos receptores y siguen entre los más eficaces.",
      "La esketamina se autorizó en la Unión Europea en diciembre de 2019 para la depresión resistente.|V"
    ],
    q: [
      "¿Por qué la fluoxetina se recuerda como el primer inhibidor selectivo, aunque hubo otro antes?|La zimelidina se retiró por un efecto grave|La imipramina perdió su selectividad|La iproniazida nunca se comercializó|La zimelidina se asoció al síndrome de Guillain-Barré. La fluoxetina llegó después.",
      "Un compañero afirma que la clozapina es «un antipsicótico nuevo de los noventa». ¿Qué ocurrió en 1990?|Volvió con controles hematológicos|Se sintetizó por primera vez|Se retiró por la agranulocitosis|Se sintetizó en los cincuenta, se vendió en Europa en los setenta y quedó relegada tras los casos de 1975.",
      "¿En qué ha sido mayor el avance desde los años cincuenta?|En seguridad y comodidad|En eficacia clínica media|En número de dianas usadas|Casi todo lo recetado en 2010 actuaba sobre las dianas descubiertas en los cincuenta.",
      "¿Qué distingue a xanomelina-trospio de los antipsicóticos anteriores?|No bloquea directamente la dopamina|Bloquea más el receptor D2|Actúa solo sobre la serotonina|Fue aprobado en Estados Unidos en septiembre de 2024."
    ],
    inc: [
      "Sobre los fármacos recientes|Los anticuerpos antiamiloide carecen de riesgos|La esketamina se dirige a la depresión resistente|Los psicodélicos han vuelto a los ensayos clínicos|La relación entre beneficio y riesgo de esos anticuerpos es muy discutida."
    ],
    seq: [ "Historia de la clozapina|Síntesis a finales de los cincuenta>Venta en Europa a principios de los setenta>Casos finlandeses de 1975>Regreso con controles en 1990" ],
    cls: [] }
] },
{ n: 3, t: "Del laboratorio a la farmacia", cap: 2, pir: "media", mods: [
  { t: "La talidomida y el nacimiento de los controles modernos",
    tip: "La talidomida causó focomelia en unos 10.000 niños entre 1957 y 1961. La respuesta legal fueron las enmiendas Kefauver-Harris de 1962, que exigieron demostrar la eficacia además de la seguridad. Hoy evalúan los medicamentos la FDA, la EMA y la AEMPS. Al fabricante le corresponde acreditar que el producto es seguro y útil.",
    v: [
      "Talidomida=Sedante que causó malformaciones en unos 10.000 niños",
      "Focomelia=Malformación con extremidades muy acortadas",
      "Widukind Lenz=Pediatra alemán que dio la alarma sobre la talidomida en 1961",
      "Frances Kelsey=Evaluadora que se negó a autorizar la talidomida en Estados Unidos",
      "Enmiendas Kefauver-Harris=Normas de 1962 que exigieron demostrar también la eficacia",
      "EMA=Agencia que evalúa los medicamentos en la Unión Europea desde 1995",
      "CIMA=Buscador público con la ficha técnica y el prospecto de cada medicamento",
      "Informe Belmont=Documento de 1979 sobre protección de participantes en investigación"
    ],
    g: [
      "Antes de 1962 bastaba con acreditar que un medicamento era ___.|seguro|eficaz|rentable",
      "En la Unión Europea, la EMA evalúa y la ___ autoriza.|Comisión Europea|AEMPS|OMS",
      "La agencia que mantiene CIMA es la ___.|AEMPS|EMA|FDA",
      "La Declaración de ___ es de 1964 y se ha revisado varias veces.|Helsinki|Núremberg|Belmont",
      "Las mujeres ___ casi siempre quedan excluidas de los ensayos clínicos.|embarazadas|mayores|fumadoras"
    ],
    tf: [
      "La agencia reguladora estadounidense nació a raíz de la talidomida.|F|Existía desde 1906, aunque con menos poderes.",
      "La talidomida apenas se distribuyó en Estados Unidos.|V",
      "Corresponde a las autoridades demostrar que un medicamento es peligroso.|F|La carga de la prueba es del fabricante, que debe acreditar que es seguro y útil.",
      "En diciembre de 2026 la buspirona no figuraba en CIMA.|V"
    ],
    q: [
      "¿Qué novedad introdujeron las enmiendas de 1962?|Demostrar la eficacia del fármaco|Demostrar la seguridad del fármaco|Crear una agencia reguladora|La seguridad ya se exigía y la agencia existía. Lo nuevo fue probar la eficacia con estudios controlados.",
      "Un manual traducido recomienda un fármaco y quieres saber si se vende en España. ¿Qué consultas?|CIMA|NotificaRAM|CONSORT|CIMA recoge la ficha técnica y el prospecto de los medicamentos autorizados. NotificaRAM recibe sospechas de reacciones.",
      "¿Qué coste tiene excluir a las embarazadas de los ensayos?|Los datos proceden de registros|Los fármacos se encarecen más|Los ensayos duran el doble|Protege, pero cuando una embarazada necesita un antidepresivo faltan datos experimentales.",
      "¿Quiénes alertaron por separado de los efectos de la talidomida en 1961?|Lenz y McBride|Kelsey y Harris|Cade y Schou|Lenz era pediatra en Alemania y McBride, obstetra en Australia. Kelsey frenó su autorización en Estados Unidos."
    ],
    inc: [
      "Sobre las agencias y las normas éticas|El Código de Núremberg surgió tras la talidomida|La AEMPS informa y vigila en España|El consentimiento informado es obligatorio|El Código de Núremberg es de 1947, anterior a la talidomida."
    ],
    seq: [ "Hitos de la protección de participantes|Código de Núremberg>Declaración de Helsinki>Informe Belmont" ],
    cls: [] },
  { t: "Antes de los humanos: la fase preclínica",
    tip: "La investigación preclínica estudia los candidatos en células y en animales: si hacen lo esperado, cómo los maneja el organismo y cuánto daño causan. El índice terapéutico divide la dosis letal o tóxica entre la eficaz: cuanto mayor, más seguro. Los modelos animales tienen validez aparente, predictiva y de constructo, y ninguno reproduce un trastorno humano completo.",
    v: [
      "DE50=Dosis que produce el efecto buscado en la mitad de los sujetos",
      "DT50=Dosis que resulta tóxica en la mitad de los sujetos",
      "DL50=Dosis que resulta letal en la mitad de los sujetos",
      "Índice terapéutico=Cociente entre la dosis letal o tóxica y la dosis eficaz",
      "Teratogenia=Capacidad de causar malformaciones durante la gestación",
      "Laberinto en cruz elevado=Prueba de cribado de ansiolíticos basada en los brazos abiertos",
      "Nado forzado=Prueba de cribado de antidepresivos que mide la inmovilidad",
      "Autoadministración=Prueba que evalúa el potencial de abuso de una sustancia"
    ],
    g: [
      "Cuanto mayor es el índice terapéutico, ___ es el fármaco.|más seguro|más tóxico|más potente",
      "Con una DE50 de 5 mg/kg y una DL50 de 500 mg/kg, el índice terapéutico es ___.|100|2.500|0,01",
      "La preferencia por la ___ se usa como aproximación a la anhedonia.|sacarosa|cafeína|oscuridad",
      "La inhibición por ___ estudia el filtrado de estímulos en la investigación de la psicosis.|prepulso|evitación|contraste",
      "Las tres erres son reemplazar, reducir y ___.|refinar|repetir|registrar"
    ],
    tf: [
      "La DL50 es la dosis que mata a todos los animales.|F|Es la dosis letal en el 50 % de los casos.",
      "El laberinto en cruz elevado detecta bien las benzodiacepinas y peor los ISRS.|V",
      "Una rata inmóvil en el nado forzado está deprimida.|F|Puede estar ahorrando energía. La prueba tiene cierta validez predictiva, no reproduce el trastorno.",
      "Los resultados de teratogenia pueden depender de la especie elegida.|V"
    ],
    q: [
      "Un modelo animal acierta con los fármacos que luego funcionan en personas. ¿Qué validez tiene?|Predictiva|Aparente|De constructo|La aparente se refiere al parecido, y la de constructo, a compartir el mecanismo.",
      "Dos compuestos tienen la misma DE50 de 5 mg/kg. La DL50 de A es 15 y la de B es 500. ¿Cuál es más seguro?|B, con un índice de 100|A, con un índice de 3|Ambos, por tener igual DE50|El índice divide la DL50 entre la DE50. El de A es 3, un margen muy estrecho.",
      "¿Qué habría ocurrido si el laberinto en cruz elevado fuera el único filtro de ansiolíticos?|Se habrían descartado los ISRS|Se habrían descartado las benzodiacepinas|Se habrían aceptado solo los ISRS|La prueba detecta peor los ISRS, que son el tratamiento de elección de la ansiedad.",
      "Un equipo sustituye un experimento con ratones por organoides. ¿Qué erre aplica?|Reemplazar|Reducir|Refinar|Reducir es usar menos animales, y refinar, mejorar los procedimientos para evitar sufrimiento."
    ],
    inc: [
      "Sobre la fase preclínica|Incluye microdosis en voluntarios humanos|Combina estudios in vitro e in vivo|Evalúa toxicidad aguda, subaguda y crónica|La microdosis en voluntarios es la fase 0, que ya es investigación clínica."
    ],
    seq: [],
    cls: [ "Qué evalúa cada prueba animal|Ansiolíticos: laberinto en cruz elevado|Antidepresivos: nado forzado|Potencial de abuso: autoadministración" ] },
  { t: "Las cuatro fases en personas",
    tip: "La fase I estudia la seguridad, la tolerancia y la farmacocinética en pocas personas, en general sanas. La fase II busca la primera señal de eficacia y la dosis en pacientes. La fase III confirma la eficacia con asignación aleatoria. La fase IV sigue al fármaco ya comercializado. Llega al mercado aproximadamente uno de cada diez candidatos que entran en fase I.",
    v: [
      "Fase 0=Microdosis exploratoria, sin efecto terapéutico, en muy pocos voluntarios",
      "Fase I=Estudio de seguridad y tolerancia en 20–100 personas, en general sanas",
      "Fase IIa=Comprueba si el concepto funciona en pacientes",
      "Fase IIb=Compara varias dosis en pacientes",
      "Fase III=Ensayo confirmatorio amplio frente a placebo o comparador",
      "Fase IV=Seguimiento tras la comercialización en condiciones reales",
      "IND=Solicitud estadounidense para empezar a probar en humanos",
      "NDA=Solicitud estadounidense de comercialización"
    ],
    g: [
      "La fase III suele reunir entre 1.000 y ___ pacientes.|3.000|300|30.000",
      "El recorrido de un fármaco dura entre diez y ___ años.|quince|treinta|cincuenta",
      "La primera señal de eficacia se busca en la fase ___.|II|I|IV",
      "En la Unión Europea, cada ensayo necesita el dictamen de un comité de ___.|ética|farmacia|calidad",
      "Los efectos adversos muy raros suelen detectarse en la fase ___.|IV|II|III"
    ],
    tf: [
      "La fase I busca demostrar que el fármaco es eficaz.|F|Estudia la seguridad, la dosis tolerada y la farmacocinética. La eficacia se explora en la fase II.",
      "Una persona puede retirarse de un ensayo sin perder su atención habitual.|V",
      "La fase 0 equivale a la investigación preclínica.|F|La fase 0 se hace en personas, con microdosis. La preclínica usa células y animales.",
      "Un programa con 3.000 pacientes probablemente no verá una reacción que afecta a 1 de cada 10.000.|V"
    ],
    q: [
      "Un ensayo compara tres dosis de un ansiolítico nuevo en 250 pacientes. ¿En qué fase está?|Fase IIb|Fase I|Fase III|La IIb compara dosis en pacientes. La III confirma la eficacia en muestras mucho mayores.",
      "¿Qué suele exigirse en la fase III para autorizar un fármaco?|Dos ensayos positivos|Un único ensayo abierto|Diez años de seguimiento|Se confirma la eficacia con asignación aleatoria frente a placebo o a un tratamiento conocido.",
      "¿En qué población aparecen por primera vez datos de mayores con varias enfermedades?|En la de la fase IV|En la de la fase I|En la de la fase II|La fase IV observa a quienes no entraron en los ensayos, con uso real y prolongado.",
      "Se quiere incluir en un ensayo a una persona con psicosis aguda. ¿Qué hay que evaluar?|Su capacidad para decidir|Su cociente intelectual|Su nivel de estudios|También hay que contar con su representante. Es una tarea en la que el psicólogo puede intervenir."
    ],
    inc: [
      "Sobre las fases clínicas|La fase IV precede a la comercialización|La fase I suele incluir personas sanas|En la fase II caen muchos candidatos|La fase IV se realiza con el medicamento ya en el mercado."
    ],
    seq: [ "Del laboratorio al mercado|Investigación preclínica>Fase I>Fase II>Fase III>Solicitud de comercialización>Fase IV" ],
    cls: [ "Pregunta principal de cada fase|Fase I: seguridad; dosis tolerada; farmacocinética|Fase II: primera señal de eficacia; búsqueda de dosis|Fase IV: efectos raros; uso prolongado" ] },
  { t: "Autorizar no es financiar, y vigilar no acaba nunca",
    tip: "Autorizar es concluir que los beneficios superan a los riesgos en una indicación. Financiar es decidir si lo paga el sistema público. Prescribir es decidir si conviene a una persona. La farmacovigilancia recoge sospechas de reacciones adversas tras la venta, y cualquier persona puede notificarlas en NotificaRAM. La vigilancia puede añadir alarmas, pero también relajar controles.",
    v: [
      "Autorización=Conclusión de que los beneficios superan a los riesgos en una indicación",
      "Financiación=Decisión del Ministerio de Sanidad de que el sistema público lo pague",
      "Uso fuera de ficha=Prescripción justificada para una indicación no autorizada",
      "Farmacovigilancia=Detección y evaluación de reacciones adversas tras la comercialización",
      "NotificaRAM=Portal donde cualquier persona comunica sospechas de reacciones adversas",
      "Genérico=Versión de la misma molécula fabricada al vencer la patente",
      "Bioequivalencia=Llegada del principio activo a la sangre en cantidad y velocidad comparables",
      "Aducanumab=Fármaco para el alzhéimer cuyo beneficio clínico no se confirmó"
    ],
    g: [
      "Para notificar una reacción adversa basta con la ___.|sospecha|certeza|analítica",
      "En 2026, lecanemab y donanemab estaban en España ___ y no financiados.|autorizados|retirados|sin evaluar",
      "Los genéricos deben demostrar ___.|bioequivalencia|mayor eficacia|menor precio",
      "La AEMPS alertó en 2024 sobre los hijos de varones tratados con ___.|valproato|clozapina|litio",
      "Los agonistas dopaminérgicos se han relacionado con el juego ___.|patológico|compulsivo infantil|simbólico"
    ],
    tf: [
      "Todo medicamento autorizado en España está financiado por el sistema público.|F|Son decisiones distintas: un fármaco puede estar autorizado y no financiado.",
      "Un psicólogo puede notificar una sospecha de reacción adversa.|V",
      "El uso fuera de ficha técnica es ilegal en España.|F|Es legal, pero exige justificarlo e informar al paciente.",
      "Un cambio de aspecto del comprimido puede provocar un efecto nocebo.|V"
    ],
    q: [
      "Aitor empieza un fármaco para el párkinson y siente impulsos de apostar que nunca había tenido. ¿Qué es lo más adecuado?|Avisar al neurólogo y notificarlo|Tratarlo como un rasgo de carácter|Aconsejarle que deje el fármaco hoy|Es una sospecha razonable de reacción adversa. No hace falta certeza, y la retirada la decide el médico.",
      "¿Qué comunicó la AEMPS en julio de 2025 sobre la clozapina?|Espaciar análisis tras el primer año|Suprimir los análisis desde el inicio|Retirar el fármaco del mercado|El riesgo hematológico se concentra al principio. La vigilancia también puede relajar controles.",
      "Una paciente deja el tratamiento porque «me han dado otras pastillas». Es el genérico de la misma molécula. ¿Qué conviene explicarle?|Cambia el aspecto, no el tratamiento|Cambia la molécula, no la dosis|Cambia la indicación del fármaco|El genérico ha demostrado bioequivalencia. Avisar del cambio evita abandonos y dosis duplicadas.",
      "¿Qué significa que un medicamento esté autorizado?|Beneficios mayores que riesgos en ese uso|Ausencia de efectos adversos conocidos|Cobertura completa del sistema público|La autorización se refiere a una indicación concreta. Ningún fármaco carece de efectos adversos."
    ],
    inc: [
      "Sobre la vigilancia de los medicamentos|Autorizado equivale a completamente conocido|Los efectos raros suelen verse tras la venta|La información sobre un fármaco cambia con el tiempo|Los ensayos incluyen como mucho unos miles de personas durante semanas o meses."
    ],
    seq: [ "Decisiones hasta que el paciente recibe el fármaco|Autorización>Financiación>Prescripción" ],
    cls: [] }
] },
{ n: 4, t: "Leer un ensayo clínico sin dejarse engañar", cap: 2, pir: "media", mods: [
  { t: "Comparar bien: diseños, azar y ciego",
    tip: "El ensayo controlado aleatorizado combina grupo de control, asignación al azar y enmascaramiento. El diseño cruzado necesita menos participantes, pero exige un periodo de lavado y efectos reversibles. La eficacia se mide en condiciones ideales y la efectividad, en la práctica. Cuando los efectos delatan el grupo hay desenmascaramiento funcional.",
    v: [
      "Aleatorización=Reparto al azar que equilibra factores conocidos y desconocidos",
      "Doble ciego=Ni pacientes ni investigadores conocen el tratamiento asignado",
      "Ocultación de la asignación=Quien incluye pacientes no puede prever el grupo siguiente",
      "Diseño cruzado=Cada persona recibe ambos tratamientos y es su propio control",
      "Periodo de lavado=Intervalo sin tratamiento entre las dos fases de un diseño cruzado",
      "Ensayo de no inferioridad=Busca probar que un tratamiento no es peor más allá de un margen",
      "Ensayo pragmático=Reproduce la consulta real, con pacientes complejos",
      "Desenmascaramiento funcional=Los efectos del fármaco delatan el grupo asignado"
    ],
    g: [
      "La eficacia se mide en condiciones ___.|ideales|reales|naturales",
      "Frente a una lista de ___, la diferencia entre grupos sale inflada.|espera|control activo|fármacos",
      "En el triple ciego también ignora la asignación quien ___ los datos.|analiza|publica|financia",
      "Un diseño de ___ responde a si conviene mantener un tratamiento.|discontinuación|cruce|equivalencia",
      "El diseño cruzado es adecuado para el metilfenidato en el TDAH porque su efecto es ___.|reversible|permanente|acumulativo"
    ],
    tf: [
      "Aleatorización y ocultación de la asignación son lo mismo.|F|La ocultación impide prever el grupo siguiente. Sin ella se puede «colocar» a los más graves en un lado.",
      "El diseño cruzado necesita menos participantes que el paralelo.|V",
      "Un ensayo de discontinuación permite estimar cuántos pacientes responden al principio.|F|Parte de personas que ya han respondido, así que solo informa sobre el mantenimiento.",
      "El desenmascaramiento funcional afecta mucho a la ketamina y a los psicodélicos.|V"
    ],
    q: [
      "¿Por qué no sirve un diseño cruzado para comparar dos psicoterapias?|Lo aprendido no desaparece con el lavado|Exige muchos más participantes|No permite asignar el orden al azar|La primera terapia deja huella y contamina la segunda fase.",
      "En un ensayo con psilocibina casi todos adivinan su grupo porque ven colores. ¿Cómo se llama el problema?|Desenmascaramiento funcional|Regresión a la media|Sesgo de publicación|Los efectos rompen el ciego, y la expectativa puede contaminar el resultado.",
      "Un estudio incluye a pacientes con varios diagnósticos atendidos en su centro de salud. ¿Qué mide?|Efectividad|Eficacia|Bioequivalencia|Es un ensayo pragmático. La eficacia se estima en condiciones ideales.",
      "¿Qué averigua un ensayo que compara un fármaco con otro ya establecido?|Si es mejor o peor que lo que ya existe|Si hace algo más que una pastilla inerte|Si el trastorno remite de forma espontánea|El grupo de control cambia la pregunta. Frente a placebo se averigua si el fármaco hace algo."
    ],
    inc: [
      "Sobre los diseños de ensayo|El lavado es propio del diseño paralelo|El azar reparte también factores desconocidos|La no inferioridad fija un margen de antemano|El lavado separa las dos fases del diseño cruzado. En el paralelo cada persona recibe un solo tratamiento."
    ],
    seq: [ "Pasos de un diseño cruzado|Asignación aleatoria del orden>Primer tratamiento>Periodo de lavado>Segundo tratamiento" ],
    cls: [] },
  { t: "Placebo y nocebo",
    tip: "La mejoría del grupo placebo mezcla evolución natural, regresión a la media y efecto del contexto. Ese efecto es real: en el párkinson se ha medido liberación de dopamina tras un placebo. El nocebo es el reverso, efectos adversos por expectativa. Informar es un derecho del paciente, pero el encuadre puede reducir el nocebo.",
    v: [
      "Placebo=Intervención sin el componente específico que se estudia",
      "Nocebo=Efecto adverso debido a la expectativa negativa",
      "Evolución natural=Remisión espontánea de muchos episodios",
      "Regresión a la media=Tendencia de los valores extremos a acercarse al promedio",
      "Efecto placebo=Mejoría por expectativas, condicionamiento y relación terapéutica",
      "Administración oculta=Dar un analgésico sin que el paciente lo sepa, lo que reduce el alivio",
      "Encuadre=Forma de presentar una información que puede aumentar o reducir el miedo",
      "Vía de rescate=Garantía ética para quien empeora mientras recibe placebo"
    ],
    g: [
      "En personas con párkinson, un placebo liberó ___ en el estriado.|dopamina|serotonina|GABA",
      "En los ensayos de depresión desde 1991, la respuesta al placebo ha rondado el ___.|35–40 %|5–10 %|70–75 %",
      "Los analgésicos administrados a escondidas alivian ___ que a la vista.|menos|más|igual",
      "El nocebo produce efectos ___ a causa de la expectativa.|adversos|terapéuticos|retardados",
      "En los ensayos de vacunas, las molestias con placebo equivalían al ___ de las notificadas tras la primera dosis.|76 %|16 %|46 %"
    ],
    tf: [
      "Quien mejora con placebo no tenía un trastorno real.|F|La mejoría refleja evolución natural, regresión a la media y contexto, y ocurre también en el párkinson.",
      "La respuesta al grupo placebo y el efecto placebo son conceptos distintos.|V",
      "La respuesta al placebo en la depresión crece sin parar desde los años noventa.|F|Furukawa et al. (2016) la sitúan estable, en torno al 35–40 %, desde 1991.",
      "Dar un placebo a escondidas en consulta rompe la confianza.|V"
    ],
    q: [
      "Se elige a las veinte personas con peor ánimo de cien. Una semana después, sin intervenir, puntúan algo mejor. ¿Qué lo explica?|La regresión a la media|El efecto placebo|El efecto nocebo|Parte de la mala puntuación se debía a un mal día. Sin tratamiento no puede hablarse de placebo.",
      "¿Cuándo está justificado un grupo placebo?|Si no supone un riesgo serio para la persona|Si el paciente desconoce que puede recibirlo|Si ya hay un tratamiento eficaz urgente|Exige consentimiento informado y una vía de rescate si la persona empeora.",
      "¿Cómo conviene informar de un efecto adverso que sufre una de cada diez personas?|«Nueve de cada diez personas no lo notan»|«Mejor no te cuento los efectos adversos»|«Es muy probable que acabes notándolo»|El dato es el mismo, asusta menos y respeta el derecho a la información.",
      "¿Qué estima la diferencia entre el grupo con fármaco y el grupo placebo?|El efecto específico del fármaco|La respuesta total al fármaco|La evolución natural del cuadro|Ambos grupos comparten evolución natural, regresión a la media y contexto."
    ],
    inc: [
      "Sobre el placebo|Es una prueba para detectar simuladores|Tiene correlatos cerebrales medibles|Depende en parte de la relación terapéutica|Mejorar con placebo no distingue a los enfermos «de verdad» de los demás."
    ],
    seq: [], cls: [] },
  { t: "¿Cuánto mejora? Tamaños del efecto",
    tip: "Un resultado significativo indica que la diferencia difícilmente se debe al azar, no que sea importante. La d expresa la diferencia en desviaciones típicas, y el NNT es el inverso de la diferencia absoluta de riesgos. Duplicar un riesgo muy bajo puede añadir un solo caso entre 10.000. Conviene preguntar siempre por el riesgo de partida, el comparador y la duración.",
    v: [
      "DME o d=Diferencia entre grupos expresada en desviaciones típicas",
      "RR=Cociente de riesgos, donde 1 indica igualdad entre grupos",
      "OR=Cociente de ventajas, que se aleja más de 1 cuando el suceso es frecuente",
      "HR=Cociente de tasas a lo largo del tiempo",
      "NNT=Personas que hay que tratar para lograr un beneficio adicional",
      "NNH=Personas tratadas por cada daño adicional",
      "Diferencia mínima importante=Menor cambio que una persona percibe como mejoría",
      "Intervalo de confianza=Rango que muestra la precisión de una estimación"
    ],
    g: [
      "De forma orientativa, una d de 0,5 se considera un efecto ___.|medio|pequeño|grande",
      "Un NNT ___ indica un mayor beneficio.|menor|mayor|negativo",
      "Si responde el 50 % con fármaco y el 35 % con placebo, el NNT es de unos ___.|7|15|3",
      "Con miles de participantes, una diferencia trivial puede resultar ___.|significativa|relevante|grande",
      "Pasar de 1 a 2 casos por cada 10.000 personas ___ el riesgo relativo.|duplica|triplica|mantiene"
    ],
    tf: [
      "Un resultado estadísticamente significativo es siempre clínicamente relevante.|F|La significación no informa de la magnitud ni de si el paciente lo nota.",
      "En el NNH, cuanto mayor es el número, mejor.|V",
      "Un RR de 0,50 significa que el riesgo aumenta la mitad.|F|Significa la mitad de riesgo que en el grupo de comparación.",
      "La diferencia media entre antidepresivo y placebo es inferior a 2 puntos en una escala de 52.|V"
    ],
    q: [
      "Con un fármaco responde el 60 % y con placebo el 40 %. ¿Cuál es el NNT?|5|20|1,5|La diferencia absoluta es 0,20, y 1 dividido entre 0,20 es 5.",
      "Un titular dice que un fármaco «duplica el riesgo» de una malformación. ¿Qué debes preguntar primero?|Cuál era el riesgo de partida|Qué laboratorio lo fabrica|Cuántos años lleva en venta|Duplicar un riesgo de 1 entre 10.000 añade un solo caso. Las cifras absolutas ayudan a decidir.",
      "¿Qué resultado es más sólido?|3 puntos, intervalo de 2 a 4|3 puntos, intervalo de −1 a 7|3 puntos, intervalo de −4 a 10|Un intervalo estrecho que no incluye el cero indica precisión. Los otros casi no dicen nada.",
      "Con un NNT de 7, ¿qué ocurre con siete personas tratadas?|Una responde gracias al fármaco|Siete responden gracias al fármaco|Solo una de las siete responde|Otras también responderán, pero lo habrían hecho igual con placebo."
    ],
    inc: [
      "Sobre las medidas del efecto|El NNT se calcula con el riesgo relativo|Una d de 0,8 se considera grande|Un HR de 2 indica el doble de ritmo|El NNT es el inverso de la diferencia absoluta de riesgos."
    ],
    seq: [ "Cálculo del NNT|Porcentaje de respuesta en cada grupo>Diferencia absoluta de riesgos>Expresión en tanto por uno>Inverso de esa diferencia" ],
    cls: [ "¿Qué valor es mejor para el paciente?|Cuanto menor, mejor: NNT|Cuanto mayor, mejor: NNH" ] },
  { t: "Lo que no se cuenta: sesgos y antídotos",
    tip: "Turner et al. (2008) mostraron que el 31 % de los ensayos de antidepresivos registrados no se había publicado, casi todos negativos: la literatura daba un 94 % de éxitos y la agencia, un 51 %. Otros sesgos son la notificación selectiva, el patrocinio, la selección de participantes y los abandonos. Los antídotos son el registro previo, CONSORT, los metaanálisis y GRADE.",
    v: [
      "Sesgo de publicación=Tendencia a publicar más los resultados positivos",
      "Notificación selectiva=Medir diez variables y destacar las dos que salieron bien",
      "Intención de tratar=Análisis de todos los asignados, terminen o no el estudio",
      "Registro previo=Declaración de los objetivos del ensayo antes de empezar",
      "CONSORT=Normas para redactar los informes de ensayos clínicos",
      "GRADE=Sistema que califica la certeza de la evidencia",
      "Metaanálisis=Síntesis que combina estudios y busca también los no publicados",
      "Sesgo de patrocinio=Más resultados favorables en estudios pagados por la industria"
    ],
    g: [
      "Según la agencia reguladora, eran positivos el ___ de los ensayos de antidepresivos.|51 %|94 %|31 %",
      "El efecto publicado de los antidepresivos aparecía inflado en un ___ de media.|32 %|3 %|80 %",
      "Los estudios patrocinados obtienen resultados favorables con un RR de ___.|1,27|4,50|0,75",
      "La notificación selectiva se detecta comparando el artículo con el ___.|registro previo|prospecto|resumen",
      "Excluir a personas con riesgo suicida limita la ___ de los resultados.|generalización|precisión|aleatorización"
    ],
    tf: [
      "En los antidepresivos aprobados después de 2008 la transparencia ha mejorado.|V",
      "El sesgo de patrocinio se debe casi siempre a fraude.|F|Rara vez es fraude: influyen el comparador, su dosis y lo que se decide publicar.",
      "Analizar solo a quienes terminan el estudio evita sesgos.|F|Se pierde a quien no toleró el fármaco. Lo adecuado es el análisis por intención de tratar.",
      "La mayoría de los ensayos no publicados que detectaron Turner et al. eran negativos.|V"
    ],
    q: [
      "Un ensayo excluye del análisis a los 40 pacientes que abandonaron por náuseas. ¿Qué problema tiene?|No analiza por intención de tratar|Carece de periodo de lavado|Usa un comparador inadecuado|Al quitar a quienes no toleraron el fármaco, el resultado parece mejor de lo que es.",
      "Los autores anunciaron en el registro una escala principal y publican otra distinta que salió bien. ¿Qué sesgo es?|Notificación selectiva|Regresión a la media|Desenmascaramiento|Comparar el artículo con el registro previo permite descubrirlo.",
      "¿Qué mostraron Turner et al. en 2008?|La literatura daba una imagen mejor|La agencia exageraba la eficacia|Ambas fuentes coincidían|En revistas, el 94 % de los ensayos parecían positivos, frente al 51 % según la agencia.",
      "¿Qué hace el sistema GRADE?|Califica la certeza de la evidencia|Registra los ensayos antes de empezar|Regula la redacción de los artículos|Los registros y CONSORT cumplen las otras funciones."
    ],
    inc: [
      "Sobre los sesgos|El registro previo facilita ocultar resultados|El patrocinio se asocia a resultados favorables|STAR∗D varía según la escala y los pacientes|El registro previo es un antídoto: permite comprobar qué se planeó medir."
    ],
    seq: [],
    cls: [ "Sesgos y antídotos|Sesgos: notificación selectiva; patrocinio; no publicar|Antídotos: registro previo; CONSORT; intención de tratar" ] }
] }
);

// SAIMAP Psicología · Psicofarmacología · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Circuitos, sinapsis y dianas", cap: 3, pir: "alta", mods: [
  { t: "Un mapa del cerebro para farmacología",
    tip: "Un fármaco se reparte por todo el cerebro y actúa donde están sus dianas. Por eso el mismo bloqueo D2 alivia síntomas positivos en la vía mesolímbica, causa síntomas extrapiramidales en la nigroestriada y eleva la prolactina en la tuberoinfundibular. La neuroimagen ha desplazado el foco de los síntomas positivos hacia el estriado asociativo.",
    v: [
      "Vía mesolímbica=Del área tegmental ventral al accumbens, ligada al incentivo",
      "Vía mesocortical=Del área tegmental ventral a la corteza prefrontal",
      "Vía nigroestriada=De la sustancia negra compacta al estriado dorsal",
      "Vía tuberoinfundibular=Del hipotálamo a la hipófisis, frena la prolactina",
      "Locus coeruleus=Origen principal de las proyecciones de noradrenalina",
      "Núcleos del rafe=Origen de las proyecciones de serotonina",
      "Núcleo basal de Meynert=Origen de proyecciones de acetilcolina hacia la corteza",
      "Ínsula=Región que informa del estado del cuerpo, como el latido o la respiración"
    ],
    g: [
      "El bloqueo D2 en la vía nigroestriada produce síntomas ___.|extrapiramidales|hormonales|negativos",
      "La hipofunción de la vía ___ se asocia a síntomas negativos y cognitivos.|mesocortical|mesolímbica|nigroestriada",
      "Las orexinas se originan en el ___ lateral.|hipotálamo|tálamo|cerebelo",
      "La histamina nace en el núcleo ___.|tuberomamilar|accumbens|caudado",
      "La neuroimagen sitúa el exceso de dopamina de la psicosis sobre todo en el estriado ___.|asociativo|ventral|motor"
    ],
    tf: [
      "Al bloquear la dopamina en la vía tuberoinfundibular, la prolactina sube.|V",
      "Un antipsicótico actúa solo en la vía mesolímbica.|F|Se reparte por todo el cerebro y bloquea D2 en las cuatro vías. De ahí sus efectos adversos.",
      "La amígdala interviene en la detección de la amenaza.|V",
      "La corteza prefrontal dorsolateral se ocupa sobre todo del movimiento y los hábitos.|F|Se ocupa de la memoria de trabajo y la planificación. Movimiento y hábitos dependen del estriado dorsal."
    ],
    q: [
      "Una mujer tratada con un antipsicótico deja de tener la regla y segrega leche. ¿Qué vía está implicada?|La tuberoinfundibular|La mesocortical|La nigroestriada|La dopamina frena allí la prolactina. Al bloquear D2, la prolactina aumenta.",
      "Un paciente presenta temblor y rigidez tras iniciar haloperidol. ¿Dónde actúa el bloqueo responsable?|En la vía nigroestriada|En la vía mesolímbica|En la vía mesocortical|Es la vía de la sustancia negra al estriado dorsal, relacionada con el movimiento.",
      "¿Por qué un mismo fármaco alivia un síntoma y causa otro?|Sus dianas están en varios circuitos|Su molécula cambia al cruzar al cerebro|Su dosis varía de una región a otra|El fármaco no «va» a una región: actúa donde haya dianas.",
      "¿Qué región relaciona mejor el pánico y el ansia por consumir?|La ínsula|El hipocampo|El estriado dorsal|La ínsula informa de señales corporales, que pueden interpretarse como peligro o como necesidad."
    ],
    inc: [
      "Sobre las vías dopaminérgicas|La mesolímbica termina en la hipófisis|La mesocortical llega a la corteza prefrontal|La nigroestriada parte de la sustancia negra|La que termina en la hipófisis es la tuberoinfundibular. La mesolímbica llega al accumbens."
    ],
    seq: [],
    cls: [ "Efecto del bloqueo D2 según la vía|Mesolímbica: menos síntomas positivos|Nigroestriada: temblor; rigidez|Tuberoinfundibular: amenorrea; galactorrea" ] },
  { t: "La sinapsis como lista de dianas",
    tip: "Cada paso de la transmisión es una diana: síntesis, almacenamiento, liberación, receptor, autorreceptor, recaptación y degradación. Los receptores ionotrópicos abren un canal en milisegundos. Los metabotrópicos actúan mediante proteínas G y son más lentos. Todos los receptores de serotonina son metabotrópicos salvo el 5-HT3.",
    v: [
      "Autorreceptor=Receptor de la propia neurona que frena la liberación de su transmisor",
      "VMAT2=Transportador que introduce monoaminas en las vesículas",
      "SERT=Transportador de recaptación que bloquean los ISRS",
      "Receptor ionotrópico=Receptor que es a la vez un canal de apertura rápida",
      "Receptor metabotrópico=Receptor acoplado a proteína G, de efecto más lento y duradero",
      "MAO-A=Enzima que degrada sobre todo serotonina y noradrenalina",
      "MAO-B=Enzima que predomina en el metabolismo cerebral de la dopamina",
      "Tetrabenazina=Fármaco que bloquea el llenado de las vesículas"
    ],
    g: [
      "El único receptor de serotonina ionotrópico es el ___.|5-HT3|5-HT1A|5-HT2A",
      "La mirtazapina bloquea el autorreceptor ___ y quita el freno a la liberación.|α2|β1|D1",
      "La pregabalina actúa sobre los canales de ___.|calcio|sodio|cloro",
      "El donepezilo inhibe la ___.|acetilcolinesterasa|monoaminooxidasa|tirosina hidroxilasa",
      "Las ___ provocan la liberación de dopamina sin necesidad de impulso nervioso.|anfetaminas|benzodiacepinas|ortopramidas"
    ],
    tf: [
      "El receptor GABA-B es ionotrópico.|F|Es metabotrópico. El ionotrópico es el GABA-A.",
      "La lamotrigina y la carbamazepina actúan en buena parte sobre los canales de sodio.|V",
      "Aumentar un transmisor en la sinapsis garantiza que aumente su función a largo plazo.|F|La célula receptora se ajusta, y el resultado final puede ser distinto e incluso contrario.",
      "La moclobemida actúa sobre la MAO-A y la rasagilina, sobre la MAO-B.|V"
    ],
    q: [
      "Un fármaco impide que las vesículas se llenen de monoaminas. ¿Qué diana bloquea?|VMAT2|SERT|MAO-A|Es el mecanismo de la tetrabenazina. SERT recapta serotonina y la MAO la degrada.",
      "¿Qué ocurre al bloquear un autorreceptor inhibidor?|Aumenta la liberación del transmisor|Disminuye la síntesis del transmisor|Se acelera la degradación del transmisor|El autorreceptor informa de que hay bastante transmisor y frena la neurona. Al bloquearlo, el freno desaparece.",
      "Un paciente empieza con reboxetina y nota sudor y palpitaciones. ¿Qué mecanismo lo explica?|Más señal de noradrenalina|Menos señal de dopamina|Más bloqueo de la histamina|Bloquea el transportador de noradrenalina y aumenta la señal allí donde llega el locus coeruleus.",
      "¿Cuál es la diferencia principal entre receptores ionotrópicos y metabotrópicos?|La rapidez y la duración del efecto|El tipo de neurona que los fabrica|La región cerebral en la que están|Los ionotrópicos abren un canal en milisegundos. Los metabotrópicos usan segundos mensajeros."
    ],
    inc: [
      "Sobre las dianas de los fármacos|El litio bloquea un canal de cloro|La levodopa aporta un precursor|Los antipsicóticos bloquean D2|El litio actúa después del receptor, en la señalización interna de la célula."
    ],
    seq: [ "Pasos de la transmisión sináptica|Síntesis>Almacenamiento en vesículas>Liberación>Unión al receptor>Recaptación o degradación" ],
    cls: [ "Tipo de receptor|Ionotrópicos: GABA-A; NMDA; nicotínicos; 5-HT3|Metabotrópicos: D2; GABA-B; muscarínicos; 5-HT2A" ] },
  { t: "Agonistas, antagonistas y todo lo que hay en medio",
    tip: "El agonista total activa el receptor al máximo, el parcial lo hace con un techo menor, el antagonista lo bloquea y el agonista inverso reduce su actividad basal. El agonista parcial estimula donde falta transmisor y rebaja la señal donde sobra. Las benzodiacepinas son moduladores alostéricos positivos: aumentan la frecuencia de apertura del canal cuando hay GABA.",
    v: [
      "Ligando=Molécula que se une a un receptor",
      "Agonista total=Activa el receptor al máximo, como la metadona en μ",
      "Agonista parcial=Activa el receptor con un efecto máximo limitado",
      "Antagonista=Se une al receptor sin activarlo, como la naloxona en μ",
      "Agonista inverso=Reduce la actividad que el receptor tiene por sí mismo",
      "Modulador alostérico=Actúa en otro sitio y cambia el efecto del transmisor",
      "Polifarmacología=Acción de una misma molécula sobre varias dianas",
      "Polifarmacia=Uso de varios fármacos en una misma persona"
    ],
    g: [
      "Las benzodiacepinas aumentan la ___ de apertura del canal.|frecuencia|duración|selectividad",
      "El aripiprazol es un agonista ___ del receptor D2.|parcial|total|inverso",
      "La ketamina y la ___ taponan el canal del receptor NMDA.|memantina|buspirona|naloxona",
      "La vareniclina es un agonista parcial del receptor nicotínico ___.|α4β2|α7β1|α1β3",
      "Las benzodiacepinas se unen entre las subunidades α y ___ del GABA-A.|γ|β|δ"
    ],
    tf: [
      "Las benzodiacepinas son agonistas directos del receptor del GABA.|F|Son moduladores alostéricos positivos: solo potencian el efecto cuando hay GABA.",
      "Los barbitúricos a dosis altas abren el canal sin necesidad de GABA.|V",
      "Un antagonista competitivo puede desplazarse con más agonista.|V",
      "Un agonista parcial que ocupa todos los receptores logra el mismo efecto que uno total.|F|Su techo es menor aunque ocupe todos los receptores."
    ],
    q: [
      "¿Qué hace un agonista parcial donde sobra el transmisor natural?|Rebaja la señal al competir con él|Aumenta la señal hasta el máximo|Bloquea el receptor sin retorno|Sustituye al agonista pleno por una señal más débil. Donde falta transmisor, en cambio, estimula.",
      "¿Por qué una sobredosis de barbitúricos es más peligrosa que una de benzodiacepinas solas?|Abren el canal aunque falte GABA|Se eliminan mucho más despacio|Bloquean el receptor de glutamato|Las benzodiacepinas necesitan GABA y tienen un techo de efecto que los barbitúricos no tienen.",
      "Una persona con adicción a opioides recibe buprenorfina. ¿Qué ventaja da su agonismo parcial?|Un techo de depresión respiratoria|Un efecto eufórico más intenso|Una eliminación más rápida|Evita la abstinencia con un riesgo respiratorio limitado, porque su efecto máximo es menor.",
      "Un paciente toma cinco psicofármacos a la vez. ¿Cómo se llama esta situación?|Polifarmacia|Polifarmacología|Tolerancia cruzada|La polifarmacología es la acción de una sola molécula sobre varias dianas, como la clozapina."
    ],
    inc: [
      "Sobre los agonistas parciales|La naloxona es agonista parcial en μ|La buspirona actúa sobre 5-HT1A|El aripiprazol causa pocos síntomas motores|La naloxona es un antagonista de μ. El agonista parcial de ese receptor es la buprenorfina."
    ],
    seq: [ "De mayor a menor activación del receptor|Agonista total>Agonista parcial>Antagonista (actividad basal)>Agonista inverso" ],
    cls: [ "Benzodiacepinas y barbitúricos|Benzodiacepinas: frecuencia de apertura; necesitan GABA|Barbitúricos: duración de apertura; abren sin GABA a dosis altas" ] },
  { t: "El cerebro se adapta: neuroplasticidad y fármacos",
    tip: "El efecto molecular es inmediato, pero la mejoría completa depende de la neuroadaptación. El bloqueo mantenido tiende a aumentar los receptores, y la estimulación mantenida, a reducirlos. La desensibilización de los autorreceptores 5-HT1A y el BDNF son explicaciones plausibles de la demora de los antidepresivos, no demostraciones.",
    v: [
      "Neuroadaptación=Cambios del sistema nervioso ante la presencia continuada de un fármaco",
      "Regulación al alza=Aumento de receptores tras un bloqueo mantenido",
      "Regulación a la baja=Reducción de receptores tras una estimulación mantenida",
      "CREB=Proteína activada por segundos mensajeros que regula genes",
      "TrkB=Receptor del BDNF al que se unirían varios antidepresivos",
      "ΔFosB=Proteína que se acumula con el consumo repetido de drogas",
      "Hipersensibilidad D2=Explicación propuesta para la discinesia tardía",
      "Ventana de aprendizaje=Argumento para combinar un fármaco que facilita la plasticidad y la psicoterapia"
    ],
    g: [
      "Con los días, los autorreceptores 5-HT1A se ___ y el freno desaparece.|desensibilizan|multiplican|destruyen",
      "La ocupación de receptores y transportadores ocurre en ___.|minutos|semanas|meses",
      "Los cambios en espinas dendríticas y conexiones requieren ___.|semanas|segundos|minutos",
      "Que los antidepresivos «abran» la plasticidad humana sigue siendo una ___.|hipótesis|certeza|ley",
      "La proteína ΔFosB se considera una huella de la vulnerabilidad a la ___.|recaída|demencia|manía"
    ],
    tf: [
      "La demora de los antidepresivos se debe a que tardan semanas en llegar al cerebro.|F|Ocupan su diana en horas. Lo que tarda es la adaptación posterior del sistema nervioso.",
      "El hallazgo de que varios antidepresivos se unen a TrkB procede del laboratorio.|V",
      "Un bloqueo mantenido tiende a reducir el número de receptores.|F|Tiende a aumentarlos: es la regulación al alza.",
      "Quien está deprimido rara vez detecta por sí solo las primeras señales de mejoría.|V"
    ],
    q: [
      "Tomás lleva diez días con un antidepresivo y dice que «no hace nada», pero duerme algo mejor y ha contestado un mensaje que evitaba. ¿Cómo se interpreta?|Como señales tempranas de mejoría|Como un fracaso del tratamiento|Como un efecto de tolerancia|La respuesta completa tarda semanas. Conviene ayudarle a ver cambios pequeños que él no percibe.",
      "¿Qué explica en parte la demora de los ISRS?|La desensibilización de autorreceptores|La saturación de las enzimas hepáticas|La acumulación del fármaco en la grasa|Al principio los autorreceptores 5-HT1A frenan la descarga. Es una explicación plausible, no demostrada.",
      "Con el uso repetido, la misma dosis hace menos efecto. ¿Cómo se llama este fenómeno?|Tolerancia|Sensibilización|Recurrencia|Es una consecuencia de la neuroadaptación, igual que los síntomas al retirar el fármaco.",
      "¿Qué puede ocurrir tras un bloqueo prolongado de los receptores D2?|Que se vuelvan hipersensibles|Que desaparezcan por completo|Que pasen a ser ionotrópicos|Es una explicación propuesta para la discinesia tardía y para el empeoramiento al suspender de golpe."
    ],
    inc: [
      "Sobre la neuroadaptación|Está demostrado qué adaptación causa la mejoría|El BDNF favorece el crecimiento de conexiones|La tolerancia es una de sus consecuencias|Se han propuesto varias adaptaciones, pero ninguna explica todos los datos en humanos."
    ],
    seq: [ "Escalas de la respuesta a un fármaco|Ocupación de receptores>Desensibilización de autorreceptores>Expresión de genes y nuevas conexiones>Hábitos consolidados" ],
    cls: [] }
] },
{ n: 6, t: "Los mensajeros químicos del cerebro", cap: 3, pir: "alta", mods: [
  { t: "Monoaminas: dopamina, noradrenalina y serotonina",
    tip: "La dopamina se fabrica a partir de la tirosina, con la tirosina hidroxilasa como paso limitante, y la noradrenalina procede de la dopamina. La serotonina deriva del triptófano. En la corteza prefrontal el NET recoge también la dopamina, y por eso la atomoxetina aumenta ambas. No existe ningún análisis que mida la serotonina cerebral de una persona.",
    v: [
      "Tirosina=Aminoácido precursor de la dopamina y la noradrenalina",
      "Triptófano=Aminoácido de la dieta precursor de la serotonina",
      "Tirosina hidroxilasa=Enzima limitante de la síntesis de dopamina",
      "DAT=Transportador que recoge la dopamina, escaso en la corteza prefrontal",
      "NET=Transportador de noradrenalina que en la corteza prefrontal recoge también dopamina",
      "Familia D1=Receptores D1 y D5, que estimulan la célula",
      "Familia D2=Receptores D2, D3 y D4, que inhiben la célula",
      "5-HIAA=Residuo de la degradación de la serotonina"
    ],
    g: [
      "El bloqueo del receptor ___ favorece el aumento de peso.|5-HT2C|5-HT3|5-HT7",
      "Las náuseas iniciales de los ISRS se relacionan con el receptor ___.|5-HT3|5-HT1A|5-HT7",
      "La mayor parte de la serotonina del cuerpo está en el ___.|intestino|cerebro|hígado",
      "El residuo de la degradación de la dopamina es el ___.|HVA|5-HIAA|MHPG",
      "La tirosina hidroxilasa convierte la tirosina en ___.|levodopa|serotonina|adrenalina"
    ],
    tf: [
      "La serotonina del intestino atraviesa la barrera hematoencefálica.|F|No la atraviesa: la serotonina cerebral se fabrica en el propio cerebro.",
      "Los psicodélicos activan el receptor 5-HT2A y los antipsicóticos atípicos lo bloquean.|V",
      "Un análisis de orina permite saber si a una persona le falta serotonina.|F|No existe un análisis así. Los metabolitos dieron resultados inconsistentes como marcadores.",
      "La dopamina tiene más que ver con querer algo que con disfrutarlo.|V"
    ],
    q: [
      "¿Por qué la atomoxetina aumenta la dopamina en la corteza prefrontal?|Allí el NET recoge también dopamina|Allí la dopamina deriva de la noradrenalina|Allí abundan los receptores de tipo D2|Hay muy poco DAT en esa región. Al inhibir el NET aumentan noradrenalina y dopamina.",
      "Un paciente que toma un ISRS quiere añadir un suplemento de 5-HTP comprado por internet. ¿Qué riesgo hay?|Síndrome serotoninérgico|Crisis de hipertensión|Parkinsonismo|Los precursores elevan la serotonina y son peligrosos junto a un antidepresivo. Además, su eficacia no es sólida.",
      "¿Por qué se da levodopa y no dopamina en el párkinson?|La dopamina oral no llega al cerebro|La dopamina oral causa dependencia|La levodopa bloquea el receptor D2|La levodopa, su precursor, sí atraviesa la barrera hematoencefálica.",
      "¿Qué receptor es diana de la buspirona?|5-HT1A|5-HT2A|5-HT3|Se relaciona con la ansiedad y el ánimo. El 5-HT2A es diana de psicodélicos y antipsicóticos atípicos."
    ],
    inc: [
      "Sobre las monoaminas|La serotonina procede de la tirosina|La noradrenalina se obtiene de la dopamina|El bloqueo α1 baja la tensión arterial|La serotonina procede del triptófano. La tirosina es el precursor de dopamina y noradrenalina."
    ],
    seq: [ "Síntesis de las catecolaminas|Tirosina>Levodopa>Dopamina>Noradrenalina" ],
    cls: [ "Residuo de cada monoamina|Dopamina: HVA|Serotonina: 5-HIAA|Noradrenalina: MHPG" ] },
  { t: "El freno y el acelerador: GABA y glutamato",
    tip: "El glutamato excita y el GABA, que se fabrica a partir de él, inhibe. En el GABA-A, la subunidad α1 se relaciona con la sedación y la α2, con la ansiólisis. El receptor NMDA es un detector de coincidencias: necesita glutamato, un coagonista y una neurona ya despolarizada. Su exceso mata neuronas y su bloqueo puede producir síntomas psicóticos.",
    v: [
      "GABA-A=Canal de cloro inhibidor, diana de benzodiacepinas y alcohol",
      "GABA-B=Receptor metabotrópico sobre el que actúa el baclofeno",
      "Subunidad α1=Se relaciona con la sedación y la amnesia",
      "Subunidad α2=Se relaciona con la ansiólisis",
      "NMDA=Receptor de glutamato que funciona como detector de coincidencias",
      "AMPA=Receptor de glutamato que transmite la excitación momento a momento",
      "Excitotoxicidad=Muerte de neuronas por exceso de activación glutamatérgica",
      "Potenciación a largo plazo=Refuerzo duradero de una conexión muy utilizada"
    ],
    g: [
      "El GABA se fabrica a partir del ___.|glutamato|triptófano|aspartato",
      "El canal del receptor NMDA está taponado por ___ en reposo.|magnesio|calcio|sodio",
      "La subunidad ___ del GABA-A se relaciona con la memoria, sobre todo en el hipocampo.|α5|α1|α2",
      "El alcohol potencia el GABA-A e inhibe el receptor ___.|NMDA|GABA-B|D2",
      "El bloqueo moderado del NMDA con ___ se usa en el alzhéimer.|memantina|ketamina|fenciclidina"
    ],
    tf: [
      "La mayoría de las sinapsis del cerebro usan monoaminas.|F|Usan sobre todo glutamato y GABA.",
      "En ratones con la subunidad α1 insensible, las benzodiacepinas dejaban de sedar.|V",
      "La glicina y la D-serina actúan como coagonistas del receptor NMDA.|V",
      "Ya hay en la clínica un ansiolítico que actúa solo en α2 y no seda.|F|La separación es clara en ratones, pero en humanos los compuestos no han llegado a la clínica."
    ],
    q: [
      "¿Qué hace falta para que se abra el receptor NMDA?|Glutamato, coagonista y despolarización|Glutamato y entrada de magnesio|GABA, glicina e hiperpolarización|La despolarización expulsa el magnesio que tapona el canal.",
      "Un voluntario sano recibe ketamina en un experimento. ¿Qué mostraron Krystal et al. en 1994?|Síntomas parecidos a los de la psicosis|Una mejoría duradera de la memoria|Un cuadro parecido al párkinson|El bloqueo del NMDA produce ese cuadro y apoya el papel del glutamato en la psicosis.",
      "¿Por qué puede dificultar la memoria de una sesión un fármaco que bloquea el NMDA?|Frena la potenciación a largo plazo|Vacía los depósitos de acetilcolina|Aumenta la excitotoxicidad neuronal|El NMDA deja entrar calcio y la célula añade receptores AMPA. Sin ese paso, la conexión no se refuerza.",
      "¿Dónde se unen las benzodiacepinas en el GABA-A?|Entre las subunidades α y γ|Entre las subunidades α y β|En el interior del canal de cloro|El GABA se une entre α y β, y los barbitúricos, en otra zona."
    ],
    inc: [
      "Sobre GABA y glutamato|El GABA-B es un canal de cloro|El NMDA es clave en el aprendizaje|Dejar el alcohol de golpe puede causar convulsiones|El canal de cloro es el GABA-A. El GABA-B es metabotrópico."
    ],
    seq: [ "Cómo se refuerza una sinapsis glutamatérgica|Despolarización de la neurona>Salida del magnesio>Entrada de calcio por el NMDA>Más receptores AMPA" ],
    cls: [ "Subunidades del GABA-A|α1: sedación; amnesia|α2: ansiólisis|α5: memoria hipocampal" ] },
  { t: "Acetilcolina, histamina y los mensajeros del sueño",
    tip: "Muchos efectos adversos se deducen del receptor bloqueado: H1 da sueño y aumento de peso, M1 da sequedad y confusión, α1 da mareo al levantarse y D2, síntomas extrapiramidales y prolactina. La melatonina es una señal de noche más que un somnífero. La pérdida de orexinas causa la narcolepsia de tipo 1.",
    v: [
      "Acetilcolinesterasa=Enzima que degrada la acetilcolina, diana del donepezilo",
      "Efecto anticolinérgico=Boca seca, estreñimiento, visión borrosa y confusión",
      "Carga anticolinérgica=Suma de la acción de varios fármacos que bloquean los muscarínicos",
      "Receptor H1=Su bloqueo produce sueño y aumento de apetito",
      "Melatonina=Señal de noche liberada por la glándula pineal",
      "Orexinas=Péptidos hipotalámicos que estabilizan la vigilia",
      "Narcolepsia de tipo 1=Trastorno causado por la pérdida de orexinas",
      "Trospio=Bloqueante que no entra en el cerebro y acompaña a la xanomelina"
    ],
    g: [
      "El bloqueo de los receptores ___ produce hipotensión al levantarse.|α1|H1|M1",
      "El bloqueo muscarínico central puede causar ___ en personas mayores.|delírium|insomnio|euforia",
      "La melatonina actúa sobre los receptores MT1 y MT2 del reloj ___.|biológico|digestivo|cardíaco",
      "Los receptores nicotínicos son ___.|ionotrópicos|metabotrópicos|autorreceptores",
      "El agonista de las orexinas ___ mejoró la vigilia en personas con narcolepsia.|oveporexton|daridorexant|ramelteón"
    ],
    tf: [
      "La melatonina resulta más útil para desplazar horarios que para «tumbar».|V",
      "El bloqueo del receptor H1 causa boca seca y estreñimiento.|F|Esos efectos son muscarínicos. El bloqueo H1 causa sedación y aumento de apetito.",
      "La sedación de la mirtazapina y la quetiapina se relaciona con el bloqueo H1.|V",
      "El trospio atraviesa la barrera hematoencefálica para potenciar la xanomelina.|F|No entra en el cerebro: anula los efectos de la xanomelina en el resto del cuerpo."
    ],
    q: [
      "Pilar, de 78 años, toma un antihistamínico, amitriptilina y un fármaco para la incontinencia. Su familia teme un alzhéimer. ¿Qué hay que valorar antes?|La carga anticolinérgica|La falta de orexinas|El síndrome serotoninérgico|Los tres fármacos tienen acción anticolinérgica y pueden imitar una demencia. Hay que avisar al médico y repetir la valoración.",
      "Un fármaco causa somnolencia y aumento de peso. ¿Qué receptor bloquea con más probabilidad?|H1|M1|α1|El M1 da sequedad y confusión, y el α1, mareo al levantarse.",
      "¿Cómo ayuda el daridorexant a dormir?|Bloquea las orexinas|Imita la melatonina|Potencia el GABA-A|Las orexinas estabilizan la vigilia. Su pérdida completa causa narcolepsia de tipo 1.",
      "¿Qué problema resolvió la combinación de xanomelina y trospio?|Los vómitos y la diarrea|La baja entrada en el cerebro|El aumento de la prolactina|Activar los muscarínicos reducía los síntomas, pero era intolerable en el resto del cuerpo."
    ],
    inc: [
      "Sobre los efectos según el receptor|El bloqueo D2 provoca aumento de apetito|El bloqueo M1 provoca estreñimiento|El bloqueo α1 provoca mareo|El aumento de apetito se relaciona con el bloqueo H1. El bloqueo D2 da síntomas motores y prolactina."
    ],
    seq: [],
    cls: [ "Qué aparece al bloquear cada receptor|H1: sedación; aumento de peso|M1: boca seca; confusión|D2: rigidez; prolactina alta" ] },
  { t: "Opioides, endocannabinoides, cortisol y factores de crecimiento",
    tip: "El receptor μ da analgesia, euforia y depresión respiratoria, y el κ, analgesia con disforia. Los endocannabinoides viajan hacia atrás y frenan la liberación de transmisores desde el CB1 presináptico. El cortisol es el producto final del eje hipotálamo-hipófiso-adrenal. Ningún transmisor equivale a una emoción: su significado depende del circuito y del receptor.",
    v: [
      "Receptor μ=Analgesia, euforia, depresión respiratoria y pupilas contraídas",
      "Receptor κ=Analgesia acompañada de disforia",
      "Dinorfina=Opioide endógeno que contribuye al malestar de la abstinencia",
      "Anandamida=Endocannabinoide que la neurona fabrica cuando se activa",
      "CB1=Receptor presináptico que reduce la liberación de transmisores",
      "Cortisol=Hormona final del eje de respuesta al estrés",
      "CRF=Péptido del hipotálamo que inicia la respuesta del eje",
      "BDNF=Factor que favorece la supervivencia neuronal y la plasticidad"
    ],
    g: [
      "Los endocannabinoides son mensajeros ___.|retrógrados|ionotrópicos|hormonales",
      "El receptor opioide que se asocia a disforia es el ___.|κ|μ|δ",
      "La hormona de la hipófisis que estimula las suprarrenales es la ___.|ACTH|CRF|TSH",
      "El estrés crónico reduce el BDNF en el ___ de los roedores.|hipocampo|cerebelo|estriado",
      "La hipótesis neurotrófica de la depresión se asocia a Duman y ___.|Monteggia|Schildkraut|Krystal"
    ],
    tf: [
      "Los endocannabinoides se almacenan en vesículas como las monoaminas.|F|Se fabrican a demanda cuando la neurona postsináptica se activa.",
      "El THC activa el receptor CB1 de forma continua e indiscriminada.|V",
      "El eje del estrés hiperactivo sirve como prueba diagnóstica de la depresión.|F|Está hiperactivo solo en una parte de los pacientes y no sirve para diagnosticar.",
      "Los fármacos que bloquean el CRF no han dado los resultados esperados.|V"
    ],
    q: [
      "Una persona llega a urgencias con pupilas contraídas y respiración muy lenta. ¿Qué receptor está activado en exceso?|El μ|El κ|El CB1|La depresión respiratoria y la miosis son propias de los opioides que activan μ.",
      "¿Por qué el cannabis afecta a la vez a la memoria, el apetito y el tiempo percibido?|Activa el CB1 sin distinguir circuitos|Vacía los depósitos de dopamina|Bloquea los receptores muscarínicos|El sistema endocannabinoide es un ajuste fino y local. El THC actúa en todas partes a la vez.",
      "¿Qué quiere decir que un transmisor es como una letra y no como una palabra?|Su efecto depende del circuito y el receptor|Su estructura química cambia con el uso|Su cantidad total determina la emoción|La dopamina mueve un brazo en el estriado dorsal y frena una hormona en la hipófisis.",
      "¿Qué ocurre normalmente con el cortisol una vez liberado?|Frena su propio sistema|Activa más CRF sin límite|Se transforma en ACTH|Es una retroalimentación negativa. Con el estrés crónico, ese freno puede fallar."
    ],
    inc: [
      "Sobre estos mensajeros|La serotonina equivale a la felicidad|El BDNF favorece la plasticidad|El CRF participa en la ansiedad|La serotonina regula sueño, apetito, dolor y digestión. No hay una medida de felicidad que dependa de ella."
    ],
    seq: [ "Eje hipotálamo-hipófiso-adrenal|Amenaza>CRF del hipotálamo>ACTH de la hipófisis>Cortisol suprarrenal>Freno del sistema" ],
    cls: [ "Receptores opioides|μ: euforia; depresión respiratoria; estreñimiento|κ: disforia; activado por la dinorfina" ] }
] },
{ n: 7, t: "El viaje del fármaco por el cuerpo", cap: 3, pir: "alta", mods: [
  { t: "Entrar: vías y absorción",
    tip: "La farmacocinética estudia qué hace el cuerpo con el fármaco. La biodisponibilidad es la fracción de la dosis que llega a la circulación general: del 100 % por vía intravenosa y menor por vía oral, debido al primer paso hepático. Cuanto más rápido llega una sustancia al cerebro, mayor es su capacidad de enganchar.",
    v: [
      "Farmacocinética=Estudio de lo que el cuerpo hace con el fármaco",
      "Absorción=Paso del fármaco a la sangre",
      "Biodisponibilidad=Fracción de la dosis que llega a la circulación general",
      "Primer paso=Metabolismo hepático de un fármaco oral antes de repartirse",
      "Vía sublingual=Evita en gran parte el paso por el hígado",
      "Vía inhalada=Lleva la sustancia al cerebro en segundos",
      "Intramuscular de depósito=Liberación durante semanas o meses",
      "LADME=Sigla de liberación, absorción, distribución, metabolismo y excreción"
    ],
    g: [
      "La biodisponibilidad por vía ___ es del 100 %.|intravenosa|oral|sublingual",
      "La lurasidona y la ziprasidona se absorben mejor con ___.|alimentos|alcohol|ayuno",
      "La rivastigmina puede administrarse en ___.|parches|inhalador|supositorios",
      "Triturar un comprimido de liberación prolongada puede ___ toda la dosis de una vez.|liberar|destruir|bloquear",
      "Una subida ___ de la sustancia en el cerebro aumenta su potencial de abuso.|rápida|lenta|estable"
    ],
    tf: [
      "La farmacocinética estudia qué hace el fármaco al cuerpo.|F|Eso es la farmacodinamia. La farmacocinética estudia qué hace el cuerpo con el fármaco.",
      "El metilfenidato de liberación prolongada tiene menos potencial de abuso que el inmediato.|V",
      "El riesgo de la hoja de coca masticada y del crack fumado es similar, porque la molécula es la misma.|F|La molécula es la misma, pero el crack llega al cerebro en segundos y engancha mucho más.",
      "La esketamina y la naloxona pueden administrarse por vía intranasal.|V"
    ],
    q: [
      "¿Por qué una parte de la dosis oral no llega a la circulación general?|El hígado la destruye antes de repartirse|El riñón la elimina antes de absorberse|La grasa la retiene de forma permanente|Es el efecto de primer paso: la sangre del intestino atraviesa primero el hígado.",
      "Una persona con dificultad para tragar tritura su cápsula de liberación prolongada. ¿Qué riesgo corre?|Recibir toda la dosis de golpe|Perder todo el efecto del fármaco|Alargar la vida media del fármaco|La formulación está diseñada para liberar poco a poco. Conviene avisar y pedir otra presentación.",
      "¿Qué vía usa la paliperidona de larga duración?|Intramuscular de depósito|Transdérmica|Sublingual|Se libera durante semanas o meses. Algunas personas la viven como comodidad y otras como control.",
      "¿Qué factor explica mejor que la nicotina fumada enganche más que la del parche?|La velocidad de llegada al cerebro|La cantidad total de nicotina|El tipo de receptor activado|Fumada llega en segundos. El parche mantiene niveles estables."
    ],
    inc: [
      "Sobre las vías de administración|La vía oral evita el primer paso hepático|El parche mantiene niveles estables|La vía sublingual se usa con la buprenorfina|La vía oral es la que sufre el primer paso. La sublingual lo evita en gran parte."
    ],
    seq: [ "Recorrido LADME|Liberación>Absorción>Distribución>Metabolismo>Excreción" ],
    cls: [] },
  { t: "Repartirse: distribución y barrera hematoencefálica",
    tip: "Solo la fracción libre del fármaco, no unida a proteínas, atraviesa las membranas y actúa. A través de la barrera hematoencefálica pasan bien las moléculas pequeñas y solubles en grasa. La levodopa cruza con el transportador de los aminoácidos, y la carbidopa impide que se convierta antes de tiempo. En mayores, los fármacos liposolubles duran más.",
    v: [
      "Fracción libre=Parte del fármaco no unida a proteínas, la única que actúa",
      "Albúmina=Principal proteína del plasma que transporta fármacos",
      "Barrera hematoencefálica=Células y bombas que limitan el paso de la sangre al cerebro",
      "Glucoproteína P=Bomba que devuelve sustancias a la sangre",
      "Carbidopa=Impide que la levodopa se convierta en dopamina fuera del cerebro",
      "Redistribución=Paso rápido de un fármaco del cerebro al tejido graso",
      "Liposoluble=Que se disuelve en grasa y cruza bien las membranas",
      "e-lactancia.org=Consulta de compatibilidad de fármacos con la lactancia"
    ],
    g: [
      "La levodopa cruza la barrera con el transportador de los ___.|aminoácidos|azúcares|lípidos",
      "En las personas mayores aumenta la proporción de ___ corporal.|grasa|agua|músculo",
      "Una dosis única de diazepam actúa poco tiempo a causa de la ___.|redistribución|excreción renal|tolerancia",
      "Al final del embarazo, la misma dosis puede dar niveles más ___.|bajos|altos|tóxicos",
      "Conviene tomar la levodopa lejos de comidas ricas en ___.|proteínas|grasas|azúcares"
    ],
    tf: [
      "La fracción unida a proteínas es la que produce el efecto.|F|Funciona como reserva. Solo la fracción libre atraviesa las membranas y actúa.",
      "Casi todos los psicofármacos atraviesan la placenta.|V",
      "El diazepam tiene una vida media corta, y por eso una dosis única dura poco.|F|Su vida media es muy larga. La dosis única dura poco porque pasa deprisa del cerebro a la grasa.",
      "Los fármacos hidrosolubles, como el litio, alcanzan más concentración en las personas mayores.|V"
    ],
    q: [
      "Emilia, de 81 años, toma la misma dosis de diazepam desde hace una década. Ahora está torpe y se ha caído dos veces. ¿Qué ha cambiado?|Su organismo, que lo elimina peor|La potencia del comprimido|Su tolerancia, que ha aumentado|Con la edad hay más grasa y menos filtración renal. Hay que avisar a su médica, no atribuirlo a la tristeza.",
      "¿Por qué se añade carbidopa a la levodopa?|Reduce su conversión fuera del cerebro|Facilita su unión a la albúmina|Bloquea el receptor D2 estriatal|Así llega más levodopa al cerebro y hay menos náuseas.",
      "Una embarazada estable con lamotrigina empeora al final de la gestación sin haber dejado tomas. ¿Qué lo explica mejor?|El descenso de los niveles en sangre|El aumento de la grasa corporal|La acumulación en la placenta|Aumentan el volumen de sangre y el filtrado renal, y cambian varias enzimas.",
      "¿Qué molécula cruza con más facilidad la barrera hematoencefálica?|Una pequeña y liposoluble|Una grande y muy cargada|Una unida a la albúmina|Las demás necesitan un transportador o no pasan. La glucoproteína P devuelve muchas sustancias."
    ],
    inc: [
      "Sobre la distribución|La placenta es una barrera segura|La albúmina transporta parte del fármaco|La carbidopa no cruza la barrera|Casi todos los psicofármacos atraviesan la placenta, y muchos pasan a la leche."
    ],
    seq: [], cls: [] },
  { t: "Transformarse: hígado, genes y otros fármacos",
    tip: "El metabolismo hepático tiene una fase I, a cargo del citocromo P450, y una fase II de conjugación. Lorazepam, oxazepam y temazepam se saltan la fase I. Un inhibidor eleva los niveles de otro fármaco y un inductor los baja. El humo del tabaco, no la nicotina, induce CYP1A2: al dejar de fumar, la clozapina sube.",
    v: [
      "Citocromo P450=Familia de enzimas de la fase I del metabolismo",
      "Fase II=Unión a otra molécula, como el ácido glucurónico, para facilitar la eliminación",
      "Profármaco=Compuesto inactivo que se activa al metabolizarse",
      "Inductor enzimático=Acelera una enzima y reduce los niveles de otros fármacos",
      "Inhibidor enzimático=Frena una enzima y eleva los niveles de otros fármacos",
      "Paliperidona=Metabolito activo de la risperidona que se vende por separado",
      "CYP1A2=Enzima que metaboliza la clozapina y que induce el humo del tabaco",
      "CYP2D6=Enzima que inhiben la paroxetina, la fluoxetina y el bupropión"
    ],
    g: [
      "La lisdexanfetamina es un ___ de la dexanfetamina.|profármaco|metabolito|inhibidor",
      "La hierba de San Juan induce el CYP3A4 y puede restar eficacia a los ___.|anticonceptivos|antiinflamatorios|diuréticos",
      "El zumo de ___ frena el CYP3A4.|pomelo|naranja|arándanos",
      "El metabolito activo de la fluoxetina es la ___.|norfluoxetina|paroxetina|nortriptilina",
      "La ___ es inductora del CYP3A4.|carbamazepina|fluvoxamina|paroxetina"
    ],
    tf: [
      "Un parche de nicotina evita que la clozapina suba al dejar de fumar.|F|El inductor es el humo, no la nicotina. La clozapina sube igualmente.",
      "Lorazepam, oxazepam y temazepam son preferibles en personas con enfermedad hepática.|V",
      "Los inhibidores enzimáticos reducen los niveles del otro fármaco.|F|Los elevan. Los que los reducen son los inductores.",
      "En el ensayo PRIME Care, la guía genética dio solo una ventaja pequeña.|V"
    ],
    q: [
      "Un paciente tratado con clozapina ingresa en un hospital donde no puede fumar. ¿Qué es esperable?|Que suba el nivel de clozapina|Que baje el nivel de clozapina|Que no cambie con un parche|Desaparece la inducción del CYP1A2 por el humo. Hay que avisar al equipo.",
      "Una mujer que usa anticonceptivos orales toma hierba de San Juan «porque es natural». ¿Qué riesgo hay que explicarle?|Que el anticonceptivo pierda eficacia|Que el anticonceptivo se acumule|Que desarrolle tolerancia cruzada|Induce el CYP3A4. Con antidepresivos, además, favorece un síndrome serotoninérgico.",
      "¿Qué benzodiacepina conviene más a una persona con cirrosis?|Lorazepam|Diazepam|Alprazolam|Solo necesita la fase II, que se conserva mejor en la enfermedad hepática.",
      "Un laboratorio ofrece «un test genético para saber qué antidepresivo te va». ¿Qué indica la evidencia?|Utilidad limitada a casos concretos|Aciertos en casi todos los pacientes|Falta total de influencia genética|Las variantes cambian los niveles, pero guiar el tratamiento con ellas aporta una ventaja modesta."
    ],
    inc: [
      "Sobre el metabolismo|La fluvoxamina induce el CYP1A2|La quetiapina depende del CYP3A4|La risperidona depende del CYP2D6|La fluvoxamina inhibe el CYP1A2. Quien lo induce es el humo del tabaco."
    ],
    seq: [ "Por qué sube la clozapina al dejar de fumar|Desaparece el humo del tabaco>Cesa la inducción del CYP1A2>Se metaboliza más despacio>Sube el nivel en sangre" ],
    cls: [ "Efecto sobre las enzimas|Inductores: humo del tabaco; carbamazepina; hierba de San Juan|Inhibidores: fluvoxamina; paroxetina; zumo de pomelo" ] },
  { t: "Salir: vida media y estado estacionario",
    tip: "La vida media es el tiempo en que la concentración en sangre se reduce a la mitad. Tras unas cinco vidas medias el fármaco se ha eliminado, y en unas cuatro o cinco se alcanza el estado estacionario. El litio no se metaboliza: se elimina por el riñón, y todo lo que retiene sodio lo retiene a él.",
    v: [
      "Vida media=Tiempo en que la concentración plasmática se reduce a la mitad",
      "Estado estacionario=Equilibrio entre entrada y salida tras unas cinco vidas medias",
      "Cinética lineal=Eliminación de una fracción constante en cada intervalo",
      "Cinética del alcohol=Eliminación de una cantidad constante por hora",
      "Litemia=Concentración de litio en sangre",
      "Fluoxetina=Antidepresivo de vida media larga que se «autorreduce» al suspenderlo",
      "Venlafaxina=Antidepresivo de vida media corta que da síntomas al olvidar una toma",
      "Triazolam=Benzodiacepina de vida corta, con poca acumulación y más rebote"
    ],
    g: [
      "Tras dos vidas medias queda el ___ del fármaco.|25 %|50 %|3 %",
      "Tras la fluoxetina hay que esperar unas ___ semanas para iniciar un IMAO.|cinco|dos|doce",
      "Los diuréticos tiazídicos ___ la litemia.|suben|bajan|estabilizan",
      "El litio se elimina por el ___.|riñón|hígado|pulmón",
      "Las benzodiacepinas de vida larga se acumulan en los ___.|mayores|adolescentes|deportistas"
    ],
    tf: [
      "El café acelera la eliminación del alcohol.|F|Se elimina una cantidad constante por hora, porque la enzima se satura. Nada la acelera.",
      "No tiene sentido medir niveles antes del estado estacionario.|V",
      "Una dieta sin sal reduce el riesgo de intoxicación por litio.|F|Lo aumenta: el riñón retiene sodio y, con él, litio.",
      "El litio apenas se metaboliza en el hígado.|V"
    ],
    q: [
      "Un fármaco de vida media de 24 horas se toma a diario. ¿Cuándo alcanza el estado estacionario?|A los 4 o 5 días|A las 24 horas|A las 4 o 5 semanas|Hacen falta unas cuatro o cinco vidas medias, tanto para llegar como para eliminarlo.",
      "Joaquín, estable con litio, hizo senderismo en agosto y tomó ibuprofeno tres días. Llega con temblor intenso, habla pastosa y marcha insegura. ¿Qué haces?|Derivarlo a urgencias ahora|Citarlo la semana siguiente|Trabajar la ansiedad en sesión|La deshidratación y el antiinflamatorio elevan la litemia. Son signos de posible intoxicación.",
      "¿Por qué la fluoxetina da menos síntomas al suspenderla?|Por su vida media larga|Por su falta de metabolitos|Por su eliminación renal|Su metabolito activo dura unos nueve días y los niveles bajan poco a poco.",
      "¿Qué benzodiacepina produce más rebote?|Una de vida corta|Una de vida larga|Una con metabolitos activos|Las de vida corta, como el triazolam, se acumulan poco, pero su efecto cae deprisa."
    ],
    inc: [
      "Sobre lo que eleva la litemia|Aumentar el consumo de sal|Tomar ibuprofeno varios días|Sufrir una deshidratación|Más sal favorece la eliminación del litio. Lo retienen la falta de sal, la deshidratación y los antiinflamatorios."
    ],
    seq: [ "Qué queda de un fármaco con el paso de las vidas medias|100 % al inicio>50 % tras una>25 % tras dos>3 % tras cinco" ],
    cls: [ "Efecto sobre la litemia|La suben: ibuprofeno; tiazidas; deshidratación; dieta sin sal|La bajan: más sal; más agua" ] }
] },
{ n: 8, t: "Dosis, efecto y riesgo", cap: 3, pir: "alta", mods: [
  { t: "La curva dosis-respuesta",
    tip: "La farmacodinamia estudia qué hace el fármaco al cuerpo. La eficacia es la altura de la curva dosis-respuesta, es decir, el efecto máximo. La potencia es su posición, la cantidad necesaria para lograr un efecto. Lo habitual es una curva en S que llega a una meseta: más dosis no siempre es más ayuda, aunque los efectos adversos sigan creciendo.",
    v: [
      "Farmacodinamia=Estudio de lo que el fármaco hace al cuerpo",
      "Afinidad=Facilidad con que un fármaco se une al receptor",
      "Eficacia=Efecto máximo que un fármaco puede alcanzar",
      "Potencia=Cantidad de fármaco necesaria para lograr un efecto dado",
      "Curva sigmoidea=Forma de S habitual en la relación dosis-respuesta",
      "Meseta=Zona en la que subir la dosis ya no aumenta el efecto",
      "U invertida=Relación en la que poco y mucho son igual de malos",
      "Antagonista no competitivo=Aplasta la curva y reduce el efecto máximo"
    ],
    g: [
      "La potencia se mide con la ___.|DE50|DL50|DT50",
      "Un antagonista competitivo desplaza la curva a la ___.|derecha|izquierda|base",
      "En los ISRS, la eficacia se aplana a partir del equivalente a 20–___ mg de fluoxetina.|40|80|120",
      "Las catecolaminas en la corteza prefrontal siguen una curva en ___.|U invertida|línea recta|S creciente",
      "Las curvas publicadas describen ___, no a una persona concreta.|promedios|máximos|excepciones"
    ],
    tf: [
      "Un fármaco más potente es siempre más eficaz.|F|Son independientes: la potencia es la cantidad necesaria y la eficacia, el efecto máximo.",
      "Al pasar de la meseta, los efectos adversos pueden seguir aumentando.|V",
      "La mayoría de las curvas dosis-respuesta tienen forma de U invertida.|F|Lo habitual es la sigmoidea. La U invertida es una excepción.",
      "Comparar un antipsicótico nuevo con dosis altas de haloperidol favorece al nuevo en tolerabilidad.|V"
    ],
    q: [
      "A logra con 2 mg el mismo efecto máximo que B con 200 mg. ¿Qué se concluye?|A es más potente e igual de eficaz|A es más eficaz e igual de potente|A es más potente y más eficaz|Comparten la altura de la curva, pero A necesita menos cantidad.",
      "Un paciente dice: «esta pastilla es floja, solo lleva 2 mg». ¿Qué conviene aclararle?|Los miligramos no miden la eficacia|Los miligramos indican la gravedad|Los miligramos predicen la adicción|El haloperidol actúa con pocos miligramos y la clorpromazina necesita cientos, con eficacia similar.",
      "¿Qué efecto tiene un antagonista competitivo sobre el efecto máximo del agonista?|Ninguno, si se aumenta el agonista|Lo reduce de forma permanente|Lo elimina por completo|Desplaza la curva a la derecha. El no competitivo es el que la aplasta.",
      "Con 60 mg de fluoxetina un paciente no mejora más que con 40 y tolera peor el fármaco. ¿Qué lo ilustra?|La meseta de la curva|La tolerancia cruzada|El estado estacionario|Furukawa et al. (2019) vieron que la eficacia se aplana mientras aumentan los abandonos."
    ],
    inc: [
      "Sobre potencia y eficacia|La potencia es la altura de la curva|La eficacia es el efecto máximo|La afinidad es la facilidad de unión|La altura representa la eficacia. La potencia es la posición de la curva."
    ],
    seq: [ "Tramos de una curva sigmoidea|Sin efecto apreciable>Aumento rápido del efecto>Meseta" ],
    cls: [] },
  { t: "El margen de seguridad",
    tip: "La ventana terapéutica es la distancia entre la dosis que ayuda y la que daña. En el litio es muy estrecha: se busca una litemia de unos 0,6–0,8 mEq/l en el mantenimiento, y desde 1,5 aparecen signos tóxicos. Un envase de tricíclicos puede ser mortal, y por eso reducir el acceso a los medios forma parte de la prevención del suicidio.",
    v: [
      "Ventana terapéutica=Intervalo entre la dosis útil y la tóxica",
      "Litemia de mantenimiento=Alrededor de 0,6–0,8 mEq/l",
      "Litemia tóxica=A partir de 1,5 mEq/l aparecen signos de intoxicación",
      "Vigilancia del litio=Litemia, riñón, tiroides y calcio",
      "Vigilancia de la clozapina=Neutrófilos, metabolismo y estreñimiento",
      "024=Teléfono de atención a la conducta suicida en España",
      "Reducción del acceso=Medida preventiva que limita los medios letales en casa",
      "Punto SIGRE=Lugar de la farmacia donde se depositan los medicamentos sobrantes"
    ],
    g: [
      "El margen de los ISRS en sobredosis es ___.|amplio|estrecho|nulo",
      "Los tricíclicos exigen un ___ en casos de riesgo.|electrocardiograma|electroencefalograma|escáner",
      "La litemia se mide unas ___ horas después de la última toma.|doce|dos|treinta",
      "Las mujeres alcanzan concentraciones mayores de ___.|zolpidem|litio|melatonina",
      "El teléfono que atiende las emergencias es el ___.|112|016|900"
    ],
    tf: [
      "Una litemia normal descarta una intoxicación en una persona mayor.|F|Hay mayores con signos de intoxicación y cifras «normales». Se trata a la persona, no al análisis.",
      "Tomar la pastilla de litio camino del laboratorio falsea el resultado al alza.|V",
      "Una caja de ISRS es tan peligrosa en sobredosis como una de tricíclicos.|F|La de tricíclicos puede ser mortal. La de ISRS rara vez lo es por sí sola.",
      "Saber qué fármacos hay en casa forma parte de la evaluación del riesgo suicida.|V"
    ],
    q: [
      "Una paciente con ideación suicida guarda en casa varias cajas de amitriptilina. ¿Qué es prioritario?|Avisar al médico y limitar el acceso|Esperar a la siguiente revisión|Pedirle que firme un compromiso|Los tricíclicos son letales en sobredosis. Se puede limitar la dispensación o implicar a un familiar.",
      "¿Qué fármaco tiene el margen terapéutico más estrecho?|Litio|Sertralina|Lorazepam|Entre la litemia útil y la tóxica no hay ni el triple de concentración.",
      "Una litemia sale alta, pero el paciente tomó el comprimido una hora antes. ¿Qué se hace?|Repetirla en el momento adecuado|Reducir la dosis sin más pruebas|Suspender el litio ese mismo día|Se mide antes de la siguiente toma o unas doce horas después de la última.",
      "¿Qué recomendó la agencia estadounidense en 2013 sobre el zolpidem?|Menor dosis inicial en mujeres|Mayor dosis inicial en mayores|Retirada completa del mercado|Ellas alcanzan concentraciones mayores. El sexo también desplaza la ventana terapéutica."
    ],
    inc: [
      "Sobre el margen de seguridad|La ventana es igual en todas las personas|La función renal la modifica|Las mezclas la reducen en las benzodiacepinas|Cambia con la edad, el peso, el riñón, el hígado, la genética, el embarazo y otros fármacos."
    ],
    seq: [],
    cls: [ "Margen terapéutico|Amplio: ISRS; benzodiacepinas solas|Estrecho: litio; clozapina; tricíclicos en sobredosis" ] },
  { t: "Tolerancia, dependencia y retirada",
    tip: "Tolerancia es la pérdida de efecto con el uso repetido. Dependencia fisiológica no equivale a adicción, que exige pérdida de control y uso pese al daño. El rebote es el regreso rápido e intenso del síntoma. La discontinuación empieza en pocos días, incluye síntomas nuevos y mejora al reponer el fármaco, mientras que la recaída suele tardar semanas o meses.",
    v: [
      "Tolerancia=Disminución del efecto con el uso repetido",
      "Tolerancia cruzada=Tolerancia a un fármaco por el uso de otro con la misma diana",
      "Tolerancia condicionada=Respuestas compensatorias ligadas al contexto de consumo",
      "Sensibilización=Aumento de algunos efectos con la repetición",
      "Dependencia fisiológica=Adaptación que produce síntomas al retirar una sustancia",
      "Adicción=Pérdida de control, búsqueda compulsiva y uso pese al daño",
      "Rebote=Regreso rápido del síntoma original con más intensidad",
      "Recurrencia=Regreso del trastorno, en general semanas o meses después"
    ],
    g: [
      "La tolerancia condicionada a los opioides la estudió ___.|Siegel|Schou|Seeman",
      "Las benzodiacepinas tratan la abstinencia alcohólica gracias a la tolerancia ___.|cruzada|condicionada|inversa",
      "Con las benzodiacepinas, la tolerancia aparece pronto para el efecto ___.|hipnótico|amnésico|adictivo",
      "El regreso más intenso del insomnio al dejar un hipnótico es un ___.|rebote|delírium|nocebo",
      "La tolerancia ___ se debe a que el hígado metaboliza más deprisa.|farmacocinética|farmacodinámica|condicionada"
    ],
    tf: [
      "Tener síntomas al dejar un antidepresivo significa ser adicto.|F|Indica adaptación. La adicción exige pérdida de control, deseo intenso y uso pese al daño.",
      "La tolerancia de las benzodiacepinas es escasa para el daño en la memoria.|V",
      "La dosis habitual de un opioide puede ser más peligrosa en un lugar nuevo.|V",
      "La discontinuación suele empezar varios meses después de dejar el fármaco.|F|Empieza en los primeros días. Lo que aparece meses después orienta a recaída."
    ],
    q: [
      "Antonio dejó de golpe un hipnótico y la primera noche durmió dos horas, peor que nunca. ¿Qué es lo más probable?|Un rebote que cederá en días|Una recaída del insomnio crónico|Una adicción ya establecida|Concluir «sin la pastilla no puedo dormir» mantiene el consumo. Explicarlo antes cambia la interpretación.",
      "¿Qué dato orienta a discontinuación y no a recaída?|Mareo y calambres a los tres días|Tristeza a los tres meses|El mismo cuadro del episodio inicial|La discontinuación es temprana, trae síntomas nuevos y mejora deprisa al reponer el fármaco.",
      "Un paciente hipertenso nota síntomas si deja su betabloqueante. ¿Cómo se describe?|Dependencia fisiológica|Adicción|Tolerancia cruzada|Hay adaptación del organismo, pero no pérdida de control ni búsqueda compulsiva.",
      "¿Qué explica la tolerancia condicionada?|El contexto provoca una compensación|El hígado fabrica más enzimas|Los receptores disminuyen en número|Sin las señales habituales falta la respuesta compensatoria, y la misma dosis puede ser mortal."
    ],
    inc: [
      "Sobre la tolerancia|Es idéntica para todos los efectos del fármaco|Puede deberse a cambios en los receptores|El fenómeno contrario es la sensibilización|Es selectiva: se pierde antes el efecto hipnótico de las benzodiacepinas que el daño en la memoria."
    ],
    seq: [],
    cls: [ "¿Discontinuación o recaída?|Discontinuación: inicio en días; mareo; mejora al reponer|Recaída: inicio en semanas o meses; reproduce el trastorno" ] },
  { t: "Cuando dos fármacos se encuentran",
    tip: "Sumar benzodiacepinas, alcohol, opioides o pregabalina puede detener la respiración. El síndrome serotoninérgico empieza en horas, con clonus y reflejos exaltados. El síndrome neuroléptico maligno empieza en días, con rigidez intensa y fiebre. Ambos son urgencias: la primera medida médica es retirar el fármaco causante.",
    v: [
      "Síndrome serotoninérgico=Cuadro de horas con clonus, agitación y signos autonómicos",
      "Síndrome neuroléptico maligno=Fiebre, rigidez y confusión por bloqueo de la dopamina",
      "Clonus=Sacudidas musculares rítmicas, típicas del exceso de serotonina",
      "Rigidez «en tubo de plomo»=Signo muscular del síndrome neuroléptico maligno",
      "Suma de depresores=Combinación que puede detener la respiración",
      "Prolongación del QT=Alteración cardíaca que aumenta el riesgo de arritmia",
      "Interacción farmacodinámica=Ocurre en la diana o en sus efectos, no en el hígado",
      "Tramadol=Analgésico que puede desencadenar un síndrome serotoninérgico"
    ],
    g: [
      "En el síndrome serotoninérgico los reflejos están ___.|exaltados|disminuidos|ausentes",
      "El síndrome neuroléptico maligno suele comenzar en ___.|días|minutos|horas",
      "En el síndrome serotoninérgico las pupilas están ___.|dilatadas|contraídas|normales",
      "El citalopram a dosis altas puede prolongar el intervalo ___.|QT|PR|ST",
      "Una benzodiacepina antes de una ___ resta ocasión de aprender que no pasa nada.|exposición|evaluación|relajación"
    ],
    tf: [
      "La retirada brusca de dopaminérgicos puede causar un síndrome neuroléptico maligno.|V",
      "El síndrome serotoninérgico tarda una o dos semanas en resolverse.|F|Suele resolverse en un día o dos. Una o dos semanas tarda el neuroléptico maligno.",
      "Unir un IMAO y un ISRS puede provocar un exceso grave de serotonina.|V",
      "El psicólogo debe diferenciar con certeza ambos síndromes antes de derivar.|F|Le basta con reconocer fiebre, rigidez o sacudidas, confusión y un cambio reciente de medicación."
    ],
    q: [
      "Sara toma sertralina y un compañero le pasa tramadol. Esa noche tiembla, suda y las piernas le dan sacudidas. ¿Qué sospechas?|Síndrome serotoninérgico|Crisis de pánico|Síndrome neuroléptico maligno|Empieza en horas tras sumar un serotoninérgico y hay sacudidas. Hay que llamar a urgencias.",
      "Varios días después de iniciar haloperidol, un paciente tiene fiebre, rigidez intensa y confusión. ¿Qué cuadro sugiere?|Síndrome neuroléptico maligno|Síndrome serotoninérgico|Síndrome de discontinuación|El inicio en días, la rigidez y el bloqueo de la dopamina orientan el diagnóstico.",
      "¿Cuál es la primera medida médica en ambos síndromes?|Retirar el fármaco causante|Añadir una benzodiacepina oral|Aumentar la dosis poco a poco|Después se da soporte. Son urgencias que no pueden esperar a la próxima cita.",
      "¿Qué combinación aumenta más el riesgo de parada respiratoria?|Benzodiacepina y opioide|ISRS y melatonina|Litio y lamotrigina|Los depresores del sistema nervioso suman su efecto, y más todavía con alcohol."
    ],
    inc: [
      "Sobre los dos síndromes graves|El clonus es típico del neuroléptico maligno|Ambos pueden cursar con confusión|El serotoninérgico empieza en horas|El clonus es característico del serotoninérgico. El neuroléptico maligno cursa con rigidez intensa."
    ],
    seq: [],
    cls: [ "Serotoninérgico o neuroléptico maligno|Serotoninérgico: clonus; inicio en horas; pupilas dilatadas|Neuroléptico maligno: rigidez intensa; inicio en días; reflejos disminuidos" ] }
] }
);

// SAIMAP Psicología · Psicofarmacología · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Depresión: de las teorías a las moléculas", cap: 4, pir: "alta", mods: [
  { t: "¿Qué falla en el cerebro deprimido?",
    tip: "No hay una causa única. La hipótesis monoaminérgica nació de los fármacos, y hoy no hay pruebas consistentes de que la depresión se deba a una serotonina baja, aunque su participación en el ánimo sigue en estudio. Otras hipótesis señalan el BDNF, el glutamato o el eje del estrés. El modelo del sesgo emocional propone que los antidepresivos cambian pronto la forma de procesar lo negativo.",
    v: [
      "Hipótesis monoaminérgica=Atribuye la depresión a una transmisión insuficiente de noradrenalina o serotonina",
      "Depleción de triptófano=Técnica que reduce la síntesis de serotonina cerebral",
      "Hipótesis neurotrófica=El estrés reduce el BDNF y empobrece las conexiones",
      "Hipótesis glutamatérgica=Se apoya en el efecto rápido de la ketamina",
      "Hipótesis de los receptores=Destaca la respuesta adaptativa de la célula, no la cantidad de transmisor",
      "Sesgo emocional=Tendencia a procesar lo negativo, que los antidepresivos modifican pronto",
      "Moncrieff et al. (2022)=Revisión que no halló pruebas consistentes de una serotonina baja",
      "Harmer et al. (2017)=Trabajo que describe el cambio temprano del procesamiento emocional"
    ],
    g: [
      "En personas sanas sin antecedentes, la depleción de triptófano tiene un efecto ___ sobre el ánimo.|mínimo|grave|euforizante",
      "La hipótesis neurotrófica se apoya sobre todo en estudios con ___.|roedores|gemelos|primates",
      "El modelo del sesgo emocional conecta con la terapia cognitiva de ___.|Beck|Skinner|Rogers",
      "En el estudio de Delgado et al. (1990) empeoraron 14 de ___ pacientes ya mejorados.|21|210|15",
      "Erritzoe et al. (2023) observaron en personas deprimidas una menor ___ de serotonina.|liberación|recaptación|degradación"
    ],
    tf: [
      "Está demostrado que la depresión se debe a una falta de serotonina.|F|Nunca se demostró. La revisión de Moncrieff et al. (2022) no halló pruebas consistentes de ese déficit.",
      "Que la teoría de la serotonina falle implica que los antidepresivos no funcionan.|F|La eficacia se mide en ensayos, no por la teoría que la explica.",
      "El reconocimiento de expresiones alegres puede aumentar antes de que la persona se sienta mejor.|V",
      "La revisión de Moncrieff et al. recibió críticas por su método y sus omisiones.|V"
    ],
    q: [
      "Un paciente dice: «tengo la serotonina baja, me lo explicaron». ¿Qué respuesta es más rigurosa?|«Esa explicación nunca se demostró»|«Es cierto y se ve en un análisis»|«Entonces el fármaco no te servirá»|No hay un déficit demostrado ni una prueba que lo mida. El fármaco puede ayudar sin corregir una carencia.",
      "¿Qué indica que bajar el triptófano no deprima a las personas sanas?|Que la serotonina baja no es la causa|Que la serotonina no influye en nadie|Que la dieta protege de la depresión|Si reducirla no deprime a cualquiera, no puede ser la causa única. Sí empeoraron muchos pacientes ya tratados.",
      "Una paciente lleva una semana con un ISRS. Aún está triste, pero capta más gestos amables. ¿Qué modelo lo explica?|El del sesgo emocional|El del eje del estrés|El de la depleción de triptófano|El ánimo mejoraría después, al relacionarse con el mundo con ese nuevo filtro.",
      "¿Qué desfase intentó resolver la hipótesis de los receptores?|Mecanismo rápido y mejoría lenta|Mecanismo lento y mejoría rápida|Efecto en ratones y no en humanos|Propuso que importa la adaptación de la célula, como la desensibilización de los autorreceptores 5-HT1A."
    ],
    inc: [
      "Sobre las hipótesis de la depresión|El eje del estrés está hiperactivo en todos los casos|La inflamación afecta a un subgrupo|La serotonina sigue investigándose|El eje está hiperactivo solo en una parte de las personas con depresión."
    ],
    seq: [ "Cómo actuaría un antidepresivo según el sesgo emocional|Efecto sobre los transmisores>Cambio en el procesamiento emocional>Nuevas experiencias con ese filtro>Mejoría del ánimo" ],
    cls: [] },
  { t: "La primera línea: ISRS e IRSN",
    tip: "Los ISRS se usan primero por su equilibrio entre eficacia, sencillez y seguridad, no por ser los más eficaces. A la dosis mínima eficaz ocupan ya alrededor del 80 % de los transportadores. Las náuseas iniciales ceden en una o dos semanas. La disfunción sexual es frecuente y casi nadie la cuenta si no se pregunta. Los IRSN bloquean además el transportador de noradrenalina.",
    v: [
      "ISRS=Inhibidor selectivo de la recaptación de serotonina",
      "IRSN=Inhibidor de la recaptación de serotonina y noradrenalina",
      "Fluoxetina=ISRS de vida media larga, el de mejor evidencia en adolescentes",
      "Paroxetina=ISRS con más discontinuación, peso y disfunción sexual",
      "Fluvoxamina=ISRS con muchas interacciones, usado en el TOC",
      "Escitalopram=ISRS con pocas interacciones que alarga el QT a dosis altas",
      "Duloxetina=IRSN que se usa también en el dolor neuropático",
      "Hiponatremia=Descenso del sodio en sangre, posible en mayores tratados con ISRS"
    ],
    g: [
      "A la dosis mínima eficaz, los ISRS ocupan alrededor del ___ de los transportadores.|80 %|20 %|50 %",
      "La venlafaxina a dosis altas puede subir la ___.|tensión arterial|prolactina|litemia",
      "Los ISRS aumentan el riesgo de sangrado digestivo si se combinan con ___.|antiinflamatorios|antihistamínicos|anticonceptivos",
      "Las náuseas iniciales de los ISRS suelen ceder en una o dos ___.|semanas|horas|tomas",
      "La relación entre la dosis de un ISRS y la ocupación del transportador es ___.|hiperbólica|lineal|inversa"
    ],
    tf: [
      "Los ISRS se usan como primera opción porque son los antidepresivos más eficaces.|F|Se prefieren por su tolerabilidad, sencillez y seguridad, con una eficacia razonable.",
      "Doblar la dosis mínima eficaz de un ISRS apenas añade ocupación del transportador.|V",
      "La mayoría de los pacientes cuenta la disfunción sexual sin que se le pregunte.|F|La mayoría no lo cuenta. En Montejo et al. (2001) afectó al 59 % del conjunto.",
      "Los efectos físicos difieren mucho de un antidepresivo a otro.|V"
    ],
    q: [
      "Un hombre que toma sertralina abandona el tratamiento sin explicar el motivo. ¿Qué conviene preguntar de forma directa?|Si ha notado cambios sexuales|Si ha comido quesos curados|Si ha notado rigidez muscular|La disfunción sexual es frecuente con los ISRS, tiene solución y rara vez se menciona.",
      "¿Qué debe saber quien empieza un ISRS?|Que los primeros días puede estar peor|Que puede dejarlo al sentirse bien|Que notará todo el efecto en un día|También que la mejoría llega por partes y que no debe suspenderlo por su cuenta.",
      "Una paciente recupera la energía antes que la esperanza. ¿Qué hay que hacer?|Preguntar por el riesgo suicida|Espaciar las citas de seguimiento|Aconsejar que deje el fármaco|Ese momento exige atención: hay más energía y persiste la desesperanza.",
      "¿Qué diferencia a la venlafaxina de un ISRS a dosis medias o altas?|Bloquea también el NET|Bloquea también el H1|Inhibe también la MAO-A|Por debajo de esas dosis se comporta de forma parecida a un ISRS."
    ],
    inc: [
      "Sobre los efectos de los ISRS|Todos producen el mismo aumento de peso|Pueden causar embotamiento emocional|La inquietud inicial suele ser pasajera|Pillinger et al. (2025) hallaron hasta unos 4 kg de diferencia entre antidepresivos."
    ],
    seq: [],
    cls: [ "¿ISRS o IRSN?|ISRS: sertralina; paroxetina; citalopram; fluvoxamina|IRSN: venlafaxina; desvenlafaxina; duloxetina" ] },
  { t: "Otros caminos: del bupropión a los IMAO",
    tip: "El bupropión no altera la función sexual, pero está contraindicado en la epilepsia, la anorexia y la bulimia. La mirtazapina da sueño y apetito. Los tricíclicos bloquean además M1, H1 y α1 y son cardiotóxicos en sobredosis. Los IMAO clásicos interactúan con la tiramina de los alimentos y no deben combinarse con un ISRS.",
    v: [
      "Bupropión=Inhibe la recaptación de noradrenalina y dopamina",
      "Mirtazapina=Bloquea α2, 5-HT2, 5-HT3 y H1, con sueño y apetito",
      "Trazodona=A dosis bajas se usa para dormir, con riesgo raro de priapismo",
      "Agomelatina=Activa MT1 y MT2, bloquea 5-HT2C y obliga a vigilar el hígado",
      "Vortioxetina=Inhibe el SERT y actúa en varios receptores de serotonina",
      "Tricíclico=Antidepresivo con bloqueo M1, H1 y α1, tóxico en sobredosis",
      "IMAO=Impide la degradación de las monoaminas e interactúa con la tiramina",
      "Moclobemida=IMAO reversible y selectivo de la MAO-A, con menos restricciones"
    ],
    g: [
      "La ___ de los quesos curados puede causar una crisis hipertensiva con un IMAO clásico.|tiramina|tirosina|lecitina",
      "La cardiotoxicidad de los tricíclicos se debe al freno de los canales de ___.|sodio|cloro|magnesio",
      "El tricíclico más usado en el TOC es la ___.|clomipramina|nortriptilina|amitriptilina",
      "En Cipriani et al. (2018), el antidepresivo menos eficaz fue la ___.|reboxetina|amitriptilina|mirtazapina",
      "El priapismo es un efecto raro y urgente de la ___.|trazodona|agomelatina|duloxetina"
    ],
    tf: [
      "La mirtazapina y el bupropión son alternativas cuando un ISRS causa disfunción sexual.|V",
      "La mirtazapina es una buena elección para quien ya ha ganado doce kilos.|F|Da sueño y apetito, de modo que empeoraría el problema.",
      "La moclobemida es un IMAO irreversible y no selectivo.|F|Es reversible y selectiva de la MAO-A, y exige muchas menos restricciones.",
      "La hierba de San Juan tiene cierta eficacia en la depresión leve o moderada.|V"
    ],
    q: [
      "Una mujer con bulimia nerviosa necesita un antidepresivo. ¿Cuál está contraindicado?|El bupropión|La fluoxetina|La sertralina|Aumenta el riesgo de convulsiones, igual que en la epilepsia y la anorexia.",
      "Un paciente deprimido duerme mal y ha perdido siete kilos. ¿Qué antidepresivo podría ayudar en ambos problemas?|La mirtazapina|La reboxetina|El bupropión|El bloqueo H1 favorece el sueño y el apetito.",
      "Alguien toma trazodona para dormir, lee «antidepresivo» en el prospecto y quiere dejarla. ¿Qué se le explica?|A dosis bajas favorece el sueño|Le han ocultado un diagnóstico|Se trata de un error de la farmacia|Solo a dosis más altas actúa como antidepresivo. Aclararlo evita abandonos.",
      "¿Por qué no debe combinarse un IMAO con un ISRS?|Por el síndrome serotoninérgico|Por la agranulocitosis|Por la pérdida de eficacia|Entre uno y otro hay que dejar un periodo de lavado."
    ],
    inc: [
      "Sobre estos antidepresivos|La agomelatina destaca por su discontinuación intensa|Los tricíclicos siguen siendo útiles en el dolor crónico|La vortioxetina puede causar náuseas|La agomelatina produce poca discontinuación. Su vigilancia se centra en el hígado."
    ],
    seq: [],
    cls: [ "Efectos de los tricíclicos según el receptor|M1: boca seca; estreñimiento; confusión|H1: sueño; aumento de peso|α1: hipotensión" ] },
  { t: "Horas en lugar de semanas: ketamina, esketamina y psilocibina",
    tip: "La ketamina bloquea el NMDA y alivia en horas a parte de las personas con depresión resistente. La esketamina intranasal está autorizada en la Unión Europea desde 2019, junto con un ISRS o un IRSN y con observación de unas dos horas. La psilocibina da resultados desiguales y no está aprobada. La ruptura del ciego complica la interpretación de todos estos ensayos.",
    v: [
      "Ketamina=Anestésico que bloquea el NMDA y alivia la depresión en horas",
      "Esketamina=Forma especular de la ketamina, intranasal, para depresión resistente",
      "Psilocibina=Psicodélico que activa los receptores 5-HT2A",
      "Zarate et al. (2006)=Ensayo con 18 personas en el que respondió el 71 % al día siguiente",
      "Anand et al. (2023)=Comparación abierta entre ketamina y terapia electroconvulsiva",
      "Reif et al. (2023)=Comparó la esketamina con la quetiapina a las ocho semanas",
      "Ensayo EPISODE=Estudio de psilocibina que no alcanzó su objetivo principal",
      "Disociación=Efecto que obliga a observar al paciente tras la esketamina"
    ],
    g: [
      "La esketamina se administra por vía ___.|intranasal|oral|transdérmica",
      "Tras administrar la esketamina se observa a la persona unas ___ horas.|dos|doce|veinticuatro",
      "Frente a la electroconvulsiva, la ketamina causó menos problemas de ___.|memoria|tensión|sueño",
      "La cascada de la ketamina activaría los receptores ___.|AMPA|GABA-B|H1",
      "Los antecedentes de ___ aumentan el riesgo de los psicodélicos.|psicosis|migraña|asma"
    ],
    tf: [
      "En la fecha del temario, la psilocibina no estaba aprobada en la Unión Europea ni en Estados Unidos.|V",
      "La esketamina se utiliza como primera opción en la depresión leve.|F|Está autorizada para la depresión resistente, junto con un ISRS o un IRSN.",
      "En Zarate et al. (2006), el 71 % mantenía la mejoría a la semana.|F|El 71 % respondió al día siguiente. A la semana la mantenía el 35 %.",
      "La cascada que explicaría la rapidez de la ketamina no está confirmada del todo en personas.|V"
    ],
    q: [
      "Gonzalo quiere dejar su medicación para tomar hongos por su cuenta. ¿Qué debe hacer su psicóloga?|Explorar riesgos e implicar al psiquiatra|Prohibírselo y cerrar la conversación|Animarle, porque ya hay ensayos positivos|Un ensayo incluye selección, dosis conocida y acompañamiento. Hay que preguntar por psicosis y bipolaridad.",
      "¿Qué resultado obtuvo el ensayo EPISODE?|Respuesta del 17,0 % frente al 10,6 %|Respuesta del 55 % frente al 41 %|Remisión del 27,1 % frente al 17,6 %|La diferencia no bastó para su objetivo principal. Las otras cifras son de la ketamina y la esketamina.",
      "¿Qué limita la interpretación de los ensayos con ketamina y psicodélicos?|Los efectos delatan el grupo asignado|Los participantes carecen de síntomas|Las muestras superan las diez mil personas|La ruptura del ciego impide separar bien el efecto del fármaco y la expectativa.",
      "¿Qué comparó el estudio de Anand et al. (2023) en 403 personas con depresión resistente?|Ketamina y electroconvulsiva|Esketamina y quetiapina|Psilocibina y placebo activo|La ketamina no fue inferior, aunque el estudio era abierto y excluía la psicosis."
    ],
    inc: [
      "Sobre la esketamina|Puede usarse en casa sin supervisión|Puede elevar la tensión arterial|Se combina con un ISRS o un IRSN|Se administra en un centro sanitario por la disociación, la sedación y las subidas de tensión."
    ],
    seq: [ "Cascada propuesta para la ketamina|Bloqueo del NMDA en neuronas inhibidoras>Aumento del glutamato>Activación de los receptores AMPA>Formación de conexiones" ],
    cls: [ "Diana de cada fármaco|Receptor NMDA: ketamina; esketamina|Receptor 5-HT2A: psilocibina" ] }
] },
{ n: 10, t: "Depresión y bipolaridad en la consulta", cap: 4, pir: "alta", mods: [
  { t: "¿Cuánto ayudan y durante cuánto tiempo?",
    tip: "Los 21 antidepresivos estudiados por Cipriani et al. (2018) superaron al placebo. La diferencia media es pequeña, de 1,75 puntos en la escala de Hamilton, pero unas quince personas de cada cien obtienen un beneficio grande que no habrían logrado con placebo. El beneficio crece con la gravedad. Tras mejorar se recomiendan unos seis meses más de tratamiento.",
    v: [
      "Respuesta=Reducción de al menos el 50 % de los síntomas",
      "Remisión=Desaparición práctica de los síntomas",
      "Depresión resistente=Falta de respuesta a dos antidepresivos a dosis y tiempo adecuados",
      "Cipriani et al. (2018)=Comparación de 21 antidepresivos en 522 ensayos",
      "Stone et al. (2022)=Análisis individual de 232 ensayos de la agencia estadounidense",
      "STAR∗D=Estudio que probó hasta cuatro tratamientos sucesivos",
      "Pigott et al. (2023)=Reanálisis que rebajó la remisión acumulada al 35 %",
      "Lewis et al. (2021)=Ensayo de retirada del antidepresivo en atención primaria"
    ],
    g: [
      "La remisión equivale a ___ puntos o menos en la escala de Hamilton de 17 ítems.|7|17|24",
      "En la depresión ___, las guías recomiendan empezar por intervenciones psicológicas.|leve|grave|psicótica",
      "La diferencia entre fármaco y placebo aparece ya en la ___ semana.|primera|cuarta|octava",
      "Tras la mejoría se recomienda mantener el antidepresivo unos ___ meses más.|seis|dos|treinta",
      "El antidepresivo con mayor OR de respuesta fue la ___.|amitriptilina|reboxetina|agomelatina"
    ],
    tf: [
      "Los antidepresivos no hacen nada hasta pasadas tres o cuatro semanas.|F|La diferencia con el placebo empieza en la primera semana. Lo que tarda es la respuesta completa.",
      "La cifra del 67 % de remisión de STAR∗D es discutida.|V",
      "El beneficio frente al placebo es mayor cuanto más grave es la depresión inicial.|V",
      "Todas las personas que dejan el antidepresivo recaen en un año.|F|En Lewis et al. (2021) recayó el 56 %. Un 44 % no recayó."
    ],
    q: [
      "¿Qué proporción de respuestas grandes hallaron Stone et al. (2022)?|24,5 % con fármaco y 9,6 % con placebo|56 % con fármaco y 39 % con placebo|67 % con fármaco y 35 % con placebo|Unas quince personas de cada cien se benefician mucho gracias al fármaco.",
      "Un paciente ha pasado de 24 a 11 puntos en la escala de Hamilton. ¿Cómo se describe?|Ha respondido, pero no ha remitido|Ha remitido, pero no ha respondido|Ni ha respondido ni ha remitido|La reducción supera el 50 %, pero la remisión exige 7 puntos o menos.",
      "Una persona no muestra ningún cambio a las cuatro semanas con la dosis adecuada. ¿Qué procede?|Revisar el tratamiento con el médico|Esperar seis meses sin cambios|Concluir que es depresión resistente|La ausencia total de cambio a las dos o cuatro semanas justifica una revisión. La resistencia exige dos fracasos.",
      "¿Qué mostró el ensayo de Lewis et al. (2021) sobre la retirada?|Más recaídas al dejarlo que al seguir|Las mismas recaídas en ambos grupos|Más recaídas al seguir que al dejarlo|Recayó el 56 % de quienes lo dejaron y el 39 % de quienes siguieron."
    ],
    inc: [
      "Sobre la eficacia de los antidepresivos|La media describe bien a todos los pacientes|Superan al placebo en la depresión aguda|Algunas personas mejoran igual con placebo|La media oculta que unas personas mejoran mucho y otras nada."
    ],
    seq: [],
    cls: [ "Términos de la evolución|Respuesta: mitad de los síntomas|Remisión: 7 puntos o menos en Hamilton|Resistencia: dos fracasos adecuados" ] },
  { t: "Suicidio, retirada y combinación con psicoterapia",
    tip: "El aumento de ideación o conducta suicida con antidepresivos se limita a los menores de 25 años, es pequeño en términos absolutos y se concentra al principio: exige seguimiento, no evitar el fármaco. La retirada debe ser gradual y supervisada, con descensos cada vez más pequeños. La combinación de fármaco y psicoterapia supera a cada opción por separado.",
    v: [
      "Reducción hiperbólica=Retirada con descensos de dosis cada vez más pequeños",
      "Stone et al. (2009)=Análisis de suicidabilidad por edades con 99.231 adultos",
      "Henssler et al. (2024)=Metaanálisis sobre los síntomas al dejar el antidepresivo",
      "Horowitz y Taylor=Autores que proponen la retirada hiperbólica",
      "Cuijpers et al. (2020)=Comparación de psicoterapia, fármaco y combinación",
      "Huybrechts et al. (2014)=Estudio de ISRS en el embarazo y cardiopatías congénitas",
      "Registro diario=Ayuda a distinguir la retirada de una recaída",
      "Seguimiento estrecho=Medida clave en jóvenes durante las primeras semanas"
    ],
    g: [
      "El aumento de riesgo suicida con antidepresivos se limita a los menores de ___ años.|25|45|65",
      "En niños y adolescentes, el único antidepresivo claramente superior al placebo fue la ___.|fluoxetina|paroxetina|venlafaxina",
      "Los síntomas graves al dejar un antidepresivo rondan el ___.|3 %|33 %|17 %",
      "La psicoterapia se abandona ___ que la medicación.|menos|más|igual",
      "En la retirada hiperbólica, los pasos ___ son los que más cambian la ocupación.|finales|iniciales|intermedios"
    ],
    tf: [
      "Los antidepresivos aumentan el riesgo de suicidio en todas las edades.|F|El aumento se limita a los menores de 25 años. Después el efecto es neutro o protector.",
      "Una de cada seis personas tiene también síntomas al dejar un placebo.|V",
      "Psicoterapia y fármaco tienen efectos parecidos a corto plazo en la depresión.|V",
      "Ante un embarazo hay que suspender el antidepresivo de inmediato.|F|La decisión se toma con el médico. Una depresión grave sin tratar también implica riesgos."
    ],
    q: [
      "Lucía, de 19 años, empieza fluoxetina. ¿Qué es más importante en las primeras semanas?|Seguimiento y preguntas directas|Evitar hablar del suicidio|Duplicar pronto la dosis|Hay que preguntar por las ideas de suicidio y vigilar la agitación. El 024 atiende las 24 horas.",
      "¿Por qué los últimos miligramos de un ISRS son los más difíciles de retirar?|La ocupación cae mucho en ese tramo|El hígado deja de metabolizarlos|La vida media se duplica al final|La curva es hiperbólica: de 20 a 10 mg cambia poco, y de 5 a 0, mucho.",
      "Tres meses después de dejar el antidepresivo, tras una ruptura, reaparecen los pensamientos de culpa. ¿Qué sugiere?|Una recaída|Una discontinuación|Un efecto nocebo|La discontinuación empieza en pocos días y trae síntomas nuevos, como mareo y calambres.",
      "¿Qué ventaja añade la psicoterapia frente al fármaco solo?|El beneficio se mantiene más al acabar|El efecto aparece en unas horas|El resultado a corto plazo es doble|Los beneficios del fármaco dependen de seguir tomándolo. A corto plazo los efectos son parecidos."
    ],
    inc: [
      "Sobre la retirada del antidepresivo|Conviene bajar siempre la misma cantidad|Debe ser gradual y supervisada|El mareo es un síntoma típico|Se propone reducir cantidades cada vez menores, porque la relación con la ocupación es hiperbólica."
    ],
    seq: [],
    cls: [ "Efecto sobre el riesgo suicida según la edad|Aumento pequeño: 18 años; 22 años|Neutro o protector: 45 años; 70 años" ] },
  { t: "El litio: un clásico con vigilancia",
    tip: "El litio es la referencia en el trastorno bipolar: previene recaídas, sobre todo maníacas, y es eficaz en la manía, aunque tarda alrededor de una semana. La litemia se mide unas 12 horas después de la toma, junto con riñón, tiroides y calcio. El temblor grosero, los vómitos, la marcha inestable y la confusión son una urgencia. Su posible efecto antisuicida está en debate.",
    v: [
      "GSK-3β=Enzima inhibida por el litio, posible mediadora de su efecto",
      "Ensayo BALANCE=Estudio en el que el litio, solo o combinado, superó al valproato",
      "Litemia=Concentración de litio en sangre",
      "Temblor fino=Efecto del litio que puede aparecer con niveles normales",
      "Temblor grosero=Signo de intoxicación, junto con habla pastosa y marcha inestable",
      "Hipotiroidismo=Efecto a largo plazo del litio que obliga a vigilar la tiroides",
      "Anomalía de Ebstein=Malformación cardiaca asociada al litio, de riesgo absoluto bajo",
      "Añoranza de la hipomanía=Motivo de abandono que conviene escuchar sin moralizar"
    ],
    g: [
      "El litio reduce sobre todo las recaídas ___.|maníacas|depresivas|mixtas",
      "El litio inhibe la enzima GSK-3β y el reciclado del ___.|inositol|glutamato|triptófano",
      "En la manía aguda, el litio tarda alrededor de una ___ en actuar.|semana|hora|estación",
      "La retirada brusca del litio favorece una recaída ___.|maníaca|psicótica|ansiosa",
      "A largo plazo, el litio puede elevar el ___ en sangre.|calcio|sodio|hierro"
    ],
    tf: [
      "El efecto antisuicida específico del litio está fuera de discusión.|F|Los metaanálisis clásicos lo apoyan, pero los datos posteriores son menos claros.",
      "La insuficiencia renal grave por litio es infrecuente.|V",
      "Quien toma litio debe reducir la sal para protegerse.|F|Reducirla eleva la litemia. No hay que cambiar bruscamente la sal ni los líquidos.",
      "Responden mejor al litio las personas con manía eufórica clásica y episodios bien separados.|V"
    ],
    q: [
      "Un paciente que toma litio tiene vómitos, habla pastosa, temblor intenso y confusión. ¿Qué haces?|Derivarlo a urgencias|Proponerle relajación|Pedirle que tome menos sal|Son signos de intoxicación. Reducir la sal la agravaría.",
      "¿Por qué se suele asociar un antipsicótico al litio en la manía aguda?|El litio tarda en hacer efecto|El litio empeora la manía|El litio carece de eficacia|Es eficaz, pero tarda alrededor de una semana. El antipsicótico actúa antes.",
      "Una paciente quiere dejar el litio porque echa de menos «los días brillantes». ¿Qué suele ayudar más?|Reconocer la pérdida y sopesar el coste|Insistir en los peligros de la recaída|Evitar el tema para no reforzarlo|Comparar con honestidad lo que trajeron y lo que costaron aquellos episodios suele funcionar mejor.",
      "Una mujer que toma litio planea un embarazo. ¿Qué es lo adecuado?|Planificarlo antes con su médico|Suspender el litio en cuanto lo sepa|Cambiarlo por valproato|El riesgo absoluto es bajo y dejarlo puede causar una recaída grave. El valproato es mucho más dañino."
    ],
    inc: [
      "Sobre la vigilancia del litio|La litemia se mide justo después de la toma|Se controlan el riñón y la tiroides|La sed y la orina abundante son frecuentes|Se mide unas 12 horas después de la toma. Hacerlo antes da valores falsamente altos."
    ],
    seq: [],
    cls: [ "Efectos del litio|Posibles con niveles normales: temblor fino; sed; aumento de peso|Signos de intoxicación: temblor grosero; habla pastosa; confusión" ] },
  { t: "Más allá del litio",
    tip: "El valproato sirve en la manía, pero causa malformaciones y daño al neurodesarrollo. La lamotrigina previene la depresión, no la manía, y exige subir despacio por el riesgo de erupción grave. Los antipsicóticos son los más rápidos en la manía aguda. Un antidepresivo en solitario casi triplica el riesgo de manía: antes de tratar una depresión hay que preguntar por episodios de euforia.",
    v: [
      "Valproato=Antimaníaco que debe evitarse en mujeres que puedan quedar embarazadas",
      "Lamotrigina=Previene la fase depresiva, con riesgo de erupción cutánea grave",
      "Carbamazepina=Segunda línea en la manía, inductora de su propio metabolismo",
      "Quetiapina=Útil en la manía y en la depresión bipolar, con sedación y peso",
      "Viraje=Paso de depresión a manía, a veces favorecido por un antidepresivo",
      "Psicoeducación=Intervención que enseña a manejar el trastorno y prevenir recaídas",
      "Colom et al. (2003)=Ensayo de psicoeducación grupal realizado en Barcelona",
      "Pródromos=Primeras señales de un episodio que conviene reconocer"
    ],
    g: [
      "El valproato causa malformaciones mayores en alrededor del ___ de los hijos expuestos.|10 %|1 %|40 %",
      "El valproato ___ aproximadamente los niveles de lamotrigina.|duplica|reduce|anula",
      "Una erupción con lamotrigina obliga a consultar ___.|de inmediato|en un mes|si persiste",
      "La fase del trastorno bipolar que más tiempo ocupa es la ___.|depresiva|maníaca|mixta",
      "La psicoeducación insiste en la regularidad del ___.|sueño|ejercicio|horario laboral"
    ],
    tf: [
      "La lamotrigina es eficaz en la manía aguda.|F|Ni la lamotrigina, ni el topiramato, ni la gabapentina sirven para la manía.",
      "Con un estabilizador, los antidepresivos no aumentaron el riesgo de manía en Viktorin et al. (2014).|V",
      "La psicoeducación puede sustituir al fármaco en el trastorno bipolar.|F|Es un complemento del fármaco, no un sustituto.",
      "La carbamazepina puede restar eficacia a los anticonceptivos.|V"
    ],
    q: [
      "Clara consulta por depresión. Recuerda dos temporadas de dormir poco, sin cansarse y con muchos gastos. ¿Qué hay que hacer con ese dato?|Trasladarlo al médico que la trata|Guardarlo para el final de la terapia|Interpretarlo como buen humor|Sugiere episodios de euforia. Un antidepresivo en solitario casi triplicaría el riesgo de manía.",
      "¿Qué fármacos encabezan la comparación de Cipriani et al. (2011) en la manía aguda?|Haloperidol, risperidona y olanzapina|Lamotrigina, topiramato y gabapentina|Litio, valproato y carbamazepina|Los antipsicóticos son los más rápidos y eficaces. El segundo grupo no sirve para la manía.",
      "Una mujer de 26 años con epilepsia y deseo de ser madre toma valproato. ¿Qué riesgo añadido tiene para el hijo?|Un menor cociente intelectual|Un mayor riesgo de narcolepsia|Una mayor estatura al nacer|Meador et al. (2013) hallaron una media de 97 frente a 105–108 con otros antiepilépticos.",
      "¿Por qué es peligroso combinar valproato y lamotrigina sin ajustar la dosis?|Aumenta el riesgo de reacción cutánea|Anula el efecto de la lamotrigina|Provoca una crisis hipertensiva|El valproato eleva los niveles de lamotrigina y, con ellos, el riesgo de erupción grave."
    ],
    inc: [
      "Sobre el tratamiento del trastorno bipolar|El antidepresivo solo es la primera elección|La quetiapina ayuda en ambas fases|La olanzapina aumenta el peso|En solitario, los antidepresivos se asocian a un riesgo de manía casi triple."
    ],
    seq: [],
    cls: [ "Para qué sirve cada fármaco|Manía aguda: haloperidol; olanzapina; valproato|Prevenir la depresión: lamotrigina" ] }
] },
{ n: 11, t: "Ansiedad e insomnio", cap: 5, pir: "alta", mods: [
  { t: "Dos circuitos: alarma y bucle",
    tip: "El miedo es la respuesta a una amenaza inminente y la coordina la amígdala. La preocupación es una cadena de pensamientos que implica bucles entre corteza, estriado y tálamo. La extinción no borra el miedo: es un aprendizaje nuevo que lo inhibe. En el pánico, un fármaco puede reducir la sensación, pero solo una experiencia nueva corrige la interpretación catastrófica.",
    v: [
      "Miedo=Respuesta a una amenaza inminente, coordinada por la amígdala",
      "Preocupación=Cadena de pensamientos sobre lo que podría pasar",
      "Sustancia gris periacueductal=Organiza la huida o la paralización",
      "Lecho de la estría terminal=Interviene ante amenazas inciertas o prolongadas",
      "LeDoux=Distingue los circuitos defensivos de la experiencia consciente de miedo",
      "Klein=Propuso una alarma de asfixia demasiado sensible en el pánico",
      "Clark=Explicó el pánico por la interpretación catastrófica de las sensaciones",
      "Extinción=Aprendizaje nuevo que inhibe la respuesta de miedo anterior"
    ],
    g: [
      "En la ansiedad generalizada predomina la ___.|preocupación|paralización|alarma",
      "La extinción depende de la corteza prefrontal ___.|ventromedial|dorsolateral|premotora",
      "El locus coeruleus activado en exceso produce ___ y temblor.|palpitaciones|somnolencia|rigidez",
      "La prazosina y los betabloqueantes actúan sobre la ___.|noradrenalina|acetilcolina|histamina",
      "El receptor de glutamato implicado en la extinción es el ___.|NMDA|kainato|GABA-A"
    ],
    tf: [
      "La extinción borra el recuerdo del miedo.|F|Es un aprendizaje nuevo que inhibe al antiguo. Por eso el miedo puede volver.",
      "Un fármaco puede calmar el cuerpo y dejar intacto el pensamiento «me voy a morir».|V",
      "La amígdala es el centro de la experiencia consciente de miedo.|F|Coordina la respuesta defensiva. La experiencia consciente necesita a la corteza.",
      "Las explicaciones de Klein y de Clark sobre el pánico son compatibles.|V"
    ],
    q: [
      "Teresa da vueltas a su trabajo por la noche y sufre ataques de palpitaciones en el autobús. ¿Cómo se entiende mejor?|Dos circuitos y dos planes de trabajo|Un solo problema con dos nombres|Una fobia específica al transporte|En lo primero predomina el bucle de la preocupación y en lo segundo, la alarma.",
      "¿Qué cambia en el pánico una experiencia nueva que el fármaco no cambia?|La interpretación catastrófica|La frecuencia cardiaca en reposo|La sensibilidad de los quimiorreceptores|El fármaco puede reducir la sensación. La creencia «me va a dar un infarto» se corrige comprobando que no ocurre.",
      "¿Qué técnica encaja mejor con el bucle de la preocupación?|La resolución de problemas|La exposición a alturas|La respiración diafragmática|Es verbal y lento, y responde a técnicas cognitivas, resolución de problemas o atención plena.",
      "¿Qué hace un betabloqueante en la ansiedad?|Amortigua la respuesta del cuerpo|Detiene la preocupación|Acelera la extinción del miedo|Reduce palpitaciones y temblor, pero no modifica el pensamiento ansioso."
    ],
    inc: [
      "Sobre miedo y preocupación|En las fobias predomina la preocupación|En la práctica suelen mezclarse|Los ISRS parecen influir en ambos|En el pánico y las fobias predomina el miedo. La preocupación es propia de la ansiedad generalizada."
    ],
    seq: [],
    cls: [ "¿Alarma o bucle?|Alarma (miedo): amígdala; palpitaciones; pánico|Bucle (preocupación): pensamiento verbal; ansiedad generalizada" ] },
  { t: "Benzodiacepinas: alivio rápido, factura aplazada",
    tip: "Las benzodiacepinas tienen cinco acciones: ansiolítica, hipnótica, relajante muscular, anticonvulsiva y amnésica. Son eficaces a corto plazo, pero causan tolerancia y dependencia incluso a dosis terapéuticas, además de caídas y amnesia anterógrada. Las guías limitan su uso a periodos cortos. La retirada debe ser gradual, y mejora con terapia cognitivo-conductual.",
    v: [
      "Amnesia anterógrada=Dificultad para recordar lo ocurrido tras tomar el fármaco",
      "Flumazenilo=Antagonista que revierte el efecto de las benzodiacepinas",
      "Vida corta=Triazolam o midazolam, sin resaca pero con rebote y amnesia",
      "Vida intermedia=Lorazepam o alprazolam, con ansiedad entre dosis",
      "Vida larga=Diazepam o clorazepato, con acumulación y caídas",
      "Reacción paradójica=Desinhibición o irritabilidad en niños y mayores",
      "Ensayo EMPOWER=Folleto informativo que logró que el 27 % las dejara",
      "Deshabituación=Retirada gradual y supervisada de un sedante"
    ],
    g: [
      "En el insomnio, las benzodiacepinas se limitan a dos a ___ semanas.|cuatro|doce|veinte",
      "Dejar de golpe un uso prolongado puede causar ___.|convulsiones|hipotiroidismo|discinesia tardía",
      "El consumo de hipnosedantes en España es mayor en las ___.|mujeres|adolescentes|zonas rurales",
      "El uso de hipnosedantes en España pasó del 5,1 % en 2005 al ___ en 2026.|13,3 %|33,1 %|6,2 %",
      "En el grupo de control de EMPOWER las dejó el ___.|5 %|27 %|50 %"
    ],
    tf: [
      "La dependencia de las benzodiacepinas solo aparece con dosis superiores a las terapéuticas.|F|Puede aparecer también con dosis terapéuticas.",
      "Está demostrado que las benzodiacepinas causan alzhéimer.|F|Hay asociación, pero la ansiedad y el insomnio podrían ser los primeros síntomas de la demencia.",
      "Las benzodiacepinas de vida larga permiten una retirada más suave.|V",
      "Una reducción que se detiene unas semanas no es un fracaso.|V"
    ],
    q: [
      "Un hombre de 79 años toma diazepam desde hace años y se ha caído dos veces. ¿Qué riesgo explica mejor las caídas?|La acumulación del fármaco|El rebote entre las dosis|La inducción enzimática|Las de vida larga se acumulan en los mayores. Hay que avisar a su médico.",
      "¿Cuál de estas NO es una acción de las benzodiacepinas?|Antidepresiva|Anticonvulsiva|Amnésica|Las cinco son ansiolítica, hipnótica, relajante muscular, anticonvulsiva y amnésica.",
      "Una mujer quiere dejar el lorazepam que toma desde hace cuatro años. ¿Qué plan tiene mejor respaldo?|Reducción gradual más TCC|Suspensión inmediata con reposo|Reducción gradual más antihistamínico|La terapia cognitivo-conductual mejora los resultados. Ningún fármaco de apoyo tiene pruebas sólidas.",
      "¿Qué enseñó el ensayo EMPOWER?|Informar por escrito ya ayuda a dejarlas|Solo el ingreso permite dejarlas|La retirada rápida es la más eficaz|Un folleto con riesgos y una pauta para comentar con el médico logró un 27 % de abandonos."
    ],
    inc: [
      "Sobre los riesgos de las benzodiacepinas|La mezcla con opioides es segura a dosis bajas|Empeoran la capacidad de conducir|Pueden causar fracturas en mayores|La suma con alcohol u opioides puede provocar depresión respiratoria."
    ],
    seq: [],
    cls: [ "Duración de la acción|Corta: triazolam; midazolam|Intermedia: lorazepam; alprazolam|Larga: diazepam; clorazepato" ] },
  { t: "Alternativas para la ansiedad y para dormir",
    tip: "Los ISRS y los IRSN son la primera opción farmacológica en la ansiedad, aunque al inicio pueden aumentarla. La pregabalina actúa sobre la subunidad α2δ de los canales de calcio, no sobre el GABA. En el insomnio, el tratamiento de elección es la terapia cognitivo-conductual (TCC-I). Los fármacos Z actúan en el mismo sitio que las benzodiacepinas y también causan dependencia.",
    v: [
      "Pregabalina=Ligando α2δ de canales de calcio con efecto ansiolítico",
      "Buspirona=Agonista parcial 5-HT1A, sin sedación ni dependencia",
      "Hidroxicina=Antihistamínico que seda y puede alterar el ritmo cardiaco",
      "Propranolol=Betabloqueante que reduce el temblor ante una actuación",
      "Fármacos Z=Hipnóticos no benzodiacepínicos que actúan en el mismo sitio",
      "Daridorexant=Antagonista de los receptores de orexina para el insomnio",
      "TCC-I=Terapia cognitivo-conductual del insomnio, tratamiento de elección",
      "Control de estímulos=Componente de la terapia del insomnio centrado en la cama y el sueño"
    ],
    g: [
      "La melatonina de liberación prolongada se indica a partir de los ___ años.|55|18|30",
      "Los betabloqueantes son peligrosos en personas con ___.|asma|migraña|insomnio",
      "Los fármacos Z actúan sobre todo en receptores con la subunidad ___.|α1|α5|β2",
      "El alcohol fragmenta la ___ mitad de la noche.|segunda|primera|más profunda",
      "Se abusa de la pregabalina sobre todo junto con ___.|opioides|antidepresivos|antihistamínicos"
    ],
    tf: [
      "El zolpidem no crea dependencia porque no es una benzodiacepina.|F|Actúa en el mismo sitio del GABA-A y puede causar tolerancia, dependencia y amnesia.",
      "Los ISRS pueden aumentar la ansiedad durante los primeros días.|V",
      "La pregabalina es un fármaco gabaérgico, como indica su nombre.|F|No actúa sobre el GABA, sino sobre la subunidad α2δ de los canales de calcio.",
      "Los datos a largo plazo sobre los hipnóticos son muy escasos.|V"
    ],
    q: [
      "¿Cuál es el tratamiento de primera elección del insomnio crónico?|La TCC-I|El zolpidem|La melatonina|Los fármacos son una segunda línea de uso breve.",
      "Un violinista tiembla antes de los conciertos y pide algo puntual. ¿Qué fármaco encaja y qué límite tiene?|Propranolol, que no trata la ansiedad social|Buspirona, que causa dependencia rápida|Pregabalina, que actúa sobre el GABA|Reduce temblor y palpitaciones, pero no hay pruebas suficientes para tratar con él la ansiedad social.",
      "¿Cuánto redujo el daridorexant de 50 mg el tiempo despierto por la noche frente al placebo?|Unos 23 minutos|Unas 3 horas|Unos 2 minutos|La cifra da la medida de las expectativas razonables ante cualquier hipnótico.",
      "Una paciente toma antihistamínicos sin receta para dormir desde hace meses. ¿Qué inconveniente tienen?|Pierden efecto y son anticolinérgicos|Bloquean la orexina de forma irreversible|Causan convulsiones si se dejan|Pierden eficacia en pocos días. Muchas personas no los mencionan porque no los consideran medicación."
    ],
    inc: [
      "Sobre la buspirona|Figuraba en CIMA en diciembre de 2026|Tiene un inicio de acción lento|Actúa sobre el receptor 5-HT1A|Es muy citada en exámenes, pero no figuraba como medicamento autorizado en España."
    ],
    seq: [],
    cls: [ "Mecanismo de cada fármaco|Sitio benzodiacepínico: zolpidem; lormetazepam|Canales de calcio: pregabalina|Orexinas: daridorexant" ] },
  { t: "Qué funciona en cada trastorno",
    tip: "En la ansiedad generalizada ayudan la terapia cognitivo-conductual, los ISRS, los IRSN y la pregabalina. En el pánico se prefieren la terapia con exposición y los ISRS: el alprazolam es eficaz, pero no de elección. En la fobia específica el tratamiento es la exposición, sin fármaco. Llevar siempre una pastilla en el bolsillo puede ser una conducta de seguridad.",
    v: [
      "Slee et al. (2019)=Metaanálisis en red de 89 ensayos en ansiedad generalizada",
      "Chawla et al. (2022)=Comparación de fármacos en el trastorno de pánico",
      "Conducta de seguridad=Acción que impide comprobar que el desastre temido no ocurre",
      "Pastilla en el bolsillo=Ansiolítico que se lleva sin tomarlo y mantiene el pánico",
      "Fobia específica=Trastorno en el que los fármacos no tienen un papel estable",
      "Sertralina y escitalopram=ISRS con mejor equilibrio entre eficacia y tolerabilidad en el pánico",
      "Quetiapina en la ansiedad=Reduce más los síntomas, pero se tolera mal",
      "TCC individual=Primera recomendación de varias guías en la ansiedad social"
    ],
    g: [
      "El tratamiento de la fobia específica es la ___.|exposición|relajación|medicación",
      "En la ansiedad suele mantenerse el antidepresivo de seis meses a un ___ tras la mejoría.|año|mes|trimestre",
      "La terapia corrige en el pánico la interpretación ___ de las sensaciones.|catastrófica|literal|optimista",
      "En la ansiedad social, los ISRS aumentan la respuesta con un RR de ___.|1,65|0,65|6,50",
      "El ensayo de LSD en la ansiedad generalizada fue un estudio de fase ___.|II|III|IV"
    ],
    tf: [
      "El alprazolam es el tratamiento de elección del trastorno de pánico.|F|Es eficaz a corto plazo, pero induce dependencia. Se prefieren la terapia y los ISRS.",
      "Conviene esperar a que el fármaco haga efecto para empezar la terapia.|F|En general no hace falta: se pueden iniciar a la vez.",
      "La TCC ofrece en la ansiedad generalizada resultados comparables a los fármacos.|V",
      "Retirar el fármaco mientras hay sesiones de seguimiento ayuda a distinguir retirada y recaída.|V"
    ],
    q: [
      "Marcos nunca toma el ansiolítico, pero no sale de casa sin él: «si no me pasó nada, fue porque la llevaba». ¿Qué función cumple?|Es una conducta de seguridad|Es una prueba de recuperación|Es un efecto de tolerancia|Impide comprobar que el desastre no llega. Dejarla en casa, en su momento, forma parte de la exposición.",
      "Ignacio toma alprazolam a diario desde hace tres años y quiere empezar exposición en el metro. ¿Cuál es el primer paso?|Acordar con su médica una reducción|Retirárselo antes de la primera sesión|Tomarlo justo antes de cada viaje|La reducción ha de ser lenta, y las exposiciones no deben coincidir con una toma reciente.",
      "¿Qué fármacos respalda Slee et al. (2019) en la ansiedad generalizada por eficacia y tolerabilidad?|Duloxetina, pregabalina y escitalopram|Quetiapina, alprazolam y propranolol|Buspirona, hidroxicina y litio|También la venlafaxina. La quetiapina es eficaz, pero se tolera mal.",
      "¿Cuál es la primera opción farmacológica en la fobia específica?|Ninguna|Un ISRS|Una benzodiacepina|El tratamiento es la exposición. Los fármacos no tienen un papel estable."
    ],
    inc: [
      "Sobre los tratamientos de la ansiedad|El LSD ya es una opción disponible|Los ISRS son la primera opción en el pánico|La pregabalina sirve en la ansiedad generalizada|Robison et al. (2025) es un estudio de fase II. No es un tratamiento disponible."
    ],
    seq: [],
    cls: [ "Primera opción farmacológica|ISRS: pánico; ansiedad social|ISRS, IRSN o pregabalina: ansiedad generalizada|Ninguna: fobia específica" ] }
] },
{ n: 12, t: "Obsesiones y trauma: cuando fármaco y terapia se cruzan", cap: 5, pir: "alta", mods: [
  { t: "TOC: un circuito que no se apaga",
    tip: "En el TOC hay actividad elevada en un bucle entre corteza orbitofrontal, cingulado anterior, caudado y tálamo, que disminuye con el tratamiento, sea farmacológico o psicológico. Los ISRS se usan a dosis más altas y durante más tiempo que en la depresión: de 8 a 12 semanas. La clomipramina no ha demostrado ser superior. La respuesta se define por una reducción del 35 % en la Y-BOCS.",
    v: [
      "Circuito orbitofrontal=Bucle entre corteza, estriado y tálamo hiperactivo en el TOC",
      "Y-BOCS=Escala de gravedad del TOC, con respuesta a partir de un 35 % menos",
      "Clomipramina=Tricíclico serotoninérgico de segunda línea en el TOC",
      "Potenciación=Añadir un antipsicótico a dosis bajas cuando el ISRS no basta",
      "Predominio del hábito=Modelo en el que la secuencia se ejecuta sola pese a saberla inútil",
      "Acomodación familiar=Participación de los padres en los rituales para evitar el malestar",
      "Estimulación cerebral profunda=Recurso excepcional en casos muy resistentes",
      "Bloch et al. (2010)=Trabajo que halló algo más eficaces las dosis altas de ISRS"
    ],
    g: [
      "En el TOC, la respuesta a un ISRS se valora tras 8 a ___ semanas.|12|4|30",
      "La potenciación con un antipsicótico ayuda a una de cada ___ personas.|tres|diez|veinte",
      "El núcleo del estriado implicado en el circuito del TOC es el ___.|caudado|putamen|accumbens",
      "En la infancia, la primera opción es la EPR con participación de la ___.|familia|escuela|enfermería",
      "Para potenciar un ISRS se usan el aripiprazol o la ___.|risperidona|lamotrigina|pregabalina"
    ],
    tf: [
      "La clomipramina es claramente superior a los ISRS en el TOC.|F|Se enseñó durante años, pero las comparaciones actuales no lo confirman.",
      "La psicoterapia eficaz también reduce la hiperactividad del circuito del TOC.|V",
      "El TOC responde a dosis más bajas de ISRS que la depresión.|F|Requiere dosis más altas y más tiempo de espera.",
      "Una persona que «responde» puede seguir teniendo un TOC relevante.|V"
    ],
    q: [
      "Un paciente con TOC lleva cinco semanas con una dosis baja de sertralina y sin mejoría. ¿Qué se concluye?|Aún no puede hablarse de resistencia|El TOC es resistente a los ISRS|Hay que pasar ya a clomipramina|Faltan dosis y tiempo. También hay que revisar si se ha hecho una EPR con exposiciones reales.",
      "¿Qué reducción de la Y-BOCS suele definir la respuesta?|El 35 %|El 50 %|El 75 %|En la depresión se usa el 50 %. En el TOC, el umbral es menor.",
      "Los padres de una niña con TOC responden cada noche a sus mismas preguntas para calmarla. ¿Cómo se llama esto?|Acomodación familiar|Atribución externa|Prevención de respuesta|Es un patrón que mantiene el problema y que ningún fármaco corrige.",
      "¿Qué sugiere que el TOC responda a los ISRS y no a antidepresivos puramente noradrenérgicos?|Cierta participación de la serotonina|Un déficit demostrado de serotonina|Una causa exclusivamente genética|Es un argumento ex juvantibus. También se investigan la dopamina y el glutamato."
    ],
    inc: [
      "Sobre el TOC|Es un trastorno de ansiedad en el DSM-5-TR|Comparte con las adicciones el papel del hábito|Empieza con frecuencia en la niñez o la adolescencia|Tiene capítulo propio en el DSM-5-TR y en la CIE-11."
    ],
    seq: [ "Escalones del tratamiento farmacológico del TOC|ISRS a dosis altas>Clomipramina>Potenciación con antipsicótico>Estimulación cerebral" ],
    cls: [] },
  { t: "Exposición, pastillas o las dos cosas",
    tip: "La exposición con prevención de respuesta (EPR) consiste en afrontar lo que dispara la obsesión sin realizar la compulsión. En Foa et al. (2005) superó a la clomipramina, y añadir el fármaco aportó poco. Combinar tiene sentido en casos graves, con depresión o sin acceso a una EPR de calidad. Lo aprendido en la terapia se conserva mejor que el beneficio del fármaco al retirarlo.",
    v: [
      "EPR=Exposición con prevención de respuesta, tratamiento de elección en el TOC",
      "Foa et al. (2005)=Comparó EPR, clomipramina, combinación y placebo",
      "Skapinakis et al. (2016)=Metaanálisis en red de 54 ensayos de TOC",
      "Dosis estable=Condición para saber qué produce el cambio durante la exposición",
      "Atribución externa=Explicar el propio logro por el fármaco y no por la conducta",
      "Compulsión=Conducta que la persona evita realizar durante la EPR",
      "Lista de espera=Comparador que infla el efecto de la terapia",
      "Medida repetida=Uso periódico de la Y-BOCS para no seguir con lo que no funciona"
    ],
    g: [
      "En Foa et al. (2005), la EPR funcionó ___ que la clomipramina.|mejor|peor|igual",
      "Al retirar el fármaco, los síntomas del TOC ___ con frecuencia.|reaparecen|desaparecen|cambian de tema",
      "Durante la exposición conviene mantener una dosis ___.|estable|creciente|mínima",
      "Combinar tiene sentido si hay una ___ que impide trabajar.|depresión|afición|fobia simple",
      "En muchos ensayos psicológicos, los participantes tomaban ya una ___ estable.|medicación|dieta|rutina"
    ],
    tf: [
      "Añadir clomipramina a una EPR bien aplicada duplicó su eficacia.|F|Aportó poco en el ensayo de Foa et al. (2005).",
      "Muchos ensayos no comparan en realidad «terapia sola» con «fármaco solo».|V",
      "Conviene reservar sesiones de exposición sin el fármaco durante su retirada.|V",
      "Preferir el fármaco para evitar el esfuerzo de la exposición es una elección ilegítima.|F|Las dos preferencias son legítimas y deben formar parte de la decisión."
    ],
    q: [
      "Bruno pasa de 30 a 20 puntos en la Y-BOCS tras diez semanas con un ISRS. ¿Qué es más razonable?|Añadir la EPR al tratamiento|Cambiar de fármaco por ineficaz|Dar por terminado el tratamiento|Es un 33 % menos, muy cerca del umbral de respuesta y con mucho margen todavía.",
      "Tras tocar un pomo sin lavarse, una paciente dice: «fue la pastilla». ¿Qué conviene trabajar?|La atribución del logro|La dosis del fármaco|La gravedad de la obsesión|Anotar qué hizo ella ayuda a que el logro se atribuya a su conducta.",
      "¿Por qué evitar cambios de medicación en plena fase de exposición?|No se sabría qué causa el cambio|La exposición anula el fármaco|La dosis nueva impide aprender|Con la dosis estable se puede saber qué produce la mejoría o el empeoramiento.",
      "¿Qué cautela exige la gran eficacia de la EPR en los ensayos?|Era intensiva y con expertos|Era breve y sin terapeutas|Era solo para casos leves|No siempre es lo que hay disponible. Además, la lista de espera infla el efecto."
    ],
    inc: [
      "Sobre combinar EPR y fármaco|La combinación es obligatoria en todo TOC|Es útil si no hay EPR de calidad|Conviene planificar la retirada|Con una EPR bien aplicada, el fármaco añade poco. Se reserva para situaciones concretas."
    ],
    seq: [ "Combinar EPR y fármaco con orden|Estabilizar la dosis>Iniciar las exposiciones>Registrar la atribución del logro>Repetir exposiciones durante la retirada" ],
    cls: [] },
  { t: "TEPT: lo que sirve, lo que no y lo que está por ver",
    tip: "En el TEPT, la primera recomendación es la psicoterapia centrada en el trauma. Sertralina, paroxetina y venlafaxina tienen una eficacia modesta. Las benzodiacepinas no están indicadas: no reducen los síntomas y pueden interferir en el procesamiento del recuerdo. El mayor ensayo de la prazosina fue negativo, y la MDMA asistida sigue sin autorizar.",
    v: [
      "Psicoterapia centrada en el trauma=Exposición prolongada, procesamiento cognitivo o EMDR",
      "Prazosina=Bloqueante α1 usado contra las pesadillas, con resultados discutidos",
      "Raskind et al. (2018)=Ensayo con 304 veteranos sin ventaja sobre el placebo",
      "MDMA asistida=Tratamiento que la agencia estadounidense rechazó en agosto de 2024",
      "Ensayo en imaginación=Reescribir la pesadilla despierto y practicar la nueva versión",
      "Williams et al. (2022)=Revisión Cochrane con un 58 % de mejoría con ISRS",
      "Guina et al. (2015)=Trabajo que desaconseja las benzodiacepinas en el TEPT",
      "Atención inmediata=Seguridad, apoyo práctico, información y seguimiento"
    ],
    g: [
      "En la revisión Cochrane, mejoró con placebo el ___.|35 %|58 %|5 %",
      "La prazosina bloquea los receptores ___ de la noradrenalina.|α1|α2|β1",
      "La respuesta a un ISRS en el TEPT se valora a las ocho o ___ semanas.|doce|dos|cuarenta",
      "La mayoría de las personas se recupera de un trauma sin ___ específico.|tratamiento|recuerdo|apoyo",
      "En el TEPT, las pruebas a favor del cannabis son ___.|insuficientes|sólidas|concluyentes"
    ],
    tf: [
      "Dar una benzodiacepina justo después de un suceso traumático previene el TEPT.|F|No lo previene, y puede interferir en el procesamiento del recuerdo.",
      "Los primeros ensayos de la prazosina, pequeños, fueron positivos.|V",
      "En el TEPT, los fármacos son la primera recomendación.|F|La primera recomendación es la psicoterapia centrada en el trauma.",
      "La ruptura del ciego pesó en el rechazo de la solicitud de la MDMA.|V"
    ],
    q: [
      "Una mujer sufrió ayer una agresión y no puede dormir. La familia pide «algo para que no se quede traumatizada». ¿Qué ayuda más?|Seguridad, información y apoyo|Una benzodiacepina cada noche|Una sesión única de exposición|Las benzodiacepinas no previenen el TEPT. La mayoría se recupera sin tratamiento específico.",
      "Un veterano tiene pesadillas repetidas y no quiere medicación. ¿Qué alternativa psicológica hay?|La terapia de ensayo en imaginación|La prevención de respuesta|La psicoeducación bipolar|Se reescribe la pesadilla despierto y se practica la nueva versión. También ayuda la TCC-I.",
      "¿Qué ejemplifica la historia de la prazosina?|Un efecto que se encoge al crecer la muestra|Un efecto oculto por los primeros ensayos|Un efecto igual en todos los ensayos|Los estudios pequeños fueron positivos y el mayor, con 304 veteranos, no halló ventaja.",
      "¿Cuándo resulta más útil un ISRS en el TEPT?|Si hay depresión asociada|Si el trauma fue ayer|Si ya funciona la terapia|También si falta acceso a una psicoterapia adecuada o la persona no se siente preparada."
    ],
    inc: [
      "Sobre los fármacos en el TEPT|El lorazepam es el tratamiento de elección|La paroxetina tiene una eficacia modesta|La venlafaxina es una opción aceptada|Las benzodiacepinas no se recomiendan: no reducen los síntomas y se asocian a peores resultados."
    ],
    seq: [],
    cls: [ "Veredicto actual en el TEPT|Eficacia modesta: sertralina; paroxetina; venlafaxina|No recomendadas: lorazepam; alprazolam|Discutida o sin autorizar: prazosina; MDMA" ] },
  { t: "¿Ayuda o estorba? Fármacos durante la exposición",
    tip: "Un fármaco puede estorbar la exposición porque reduce la activación, afecta a la memoria, cambia la atribución o hace que el aprendizaje dependa del estado. En Marks et al. (1993), la exposición duplicó el efecto del alprazolam. Los antidepresivos a dosis estable son compatibles. Las benzodiacepinas a demanda deben evitarse, y la reducción de las diarias se planifica con el médico.",
    v: [
      "Aprendizaje dependiente del estado=Se recuerda peor sin el fármaco lo aprendido con él",
      "Marks et al. (1993)=Comparó exposición y alprazolam en pánico con agorafobia",
      "Barlow et al. (2000)=Comparó terapia cognitivo-conductual e imipramina en el pánico",
      "D-cicloserina=Agonista parcial del NMDA ensayado como facilitador de la extinción",
      "Mataix-Cols et al. (2017)=Metaanálisis con un efecto pequeño de la D-cicloserina",
      "Benzodiacepina a demanda=Toma puntual que debe evitarse antes de una exposición",
      "Antidepresivo estable=Tratamiento compatible con la exposición",
      "Reducir la activación=Dejar a la persona con menos que aprender en la exposición"
    ],
    g: [
      "La D-cicloserina favorece la acción del receptor ___.|NMDA|GABA-A|D2",
      "En Marks et al. (1993), el efecto de la exposición ___ al del alprazolam.|duplicó|igualó|se acercó",
      "Las benzodiacepinas dificultan ___ lo vivido en la sesión.|consolidar|verbalizar|imaginar",
      "En Barlow et al. (2000), el antidepresivo estudiado fue la ___.|imipramina|fluoxetina|sertralina",
      "La reducción de una benzodiacepina diaria se planifica con el ___.|médico|paciente solo|farmacéutico"
    ],
    tf: [
      "Con un ansiolítico previo, la exposición funciona mejor porque la persona está tranquila.|F|El objetivo no es estar tranquilo, sino aprender que se puede afrontar la situación.",
      "Hay que retirar el antidepresivo antes de iniciar la exposición.|F|A dosis estable es compatible. Conviene trabajar la atribución y prever sesiones de refuerzo.",
      "Si la sesión sale mal, la D-cicloserina podría consolidar el miedo.|V",
      "Beber para «ir más tranquilo» cumple la misma función que el ansiolítico a demanda.|V"
    ],
    q: [
      "Lidia toca pomos sin lavarse en la consulta, pero no lo logra en casa. Cuenta que toma medio lorazepam antes de cada sesión. ¿Qué lo explica mejor?|El aprendizaje depende del estado|La Y-BOCS no detecta el avance|La exposición ha sido insuficiente en número|Lo aprendido con el fármaco se recupera peor sin él. Además interfiere en la memoria y en la atribución.",
      "¿Qué ocurrió en Marks et al. (1993) al retirar el alprazolam?|Se perdió gran parte de la mejoría|Se mantuvo intacta la mejoría|Aumentó aún más la mejoría|Quienes combinaron ambos tratamientos evolucionaron peor que quienes solo hicieron exposición.",
      "¿Qué mostraron Barlow et al. (2000) seis meses después de retirar todo?|La terapia sola conservaba mejor|La imipramina sola conservaba mejor|La combinación conservaba mejor|Durante el tratamiento combinar fue algo mejor, pero la ventaja se invirtió al acabar.",
      "¿Qué lugar ocupa hoy la D-cicloserina?|No forma parte de la práctica habitual|Es de uso obligado en la exposición|Es la primera opción en el pánico|El metaanálisis de Mataix-Cols et al. (2017) halló un efecto pequeño, dependiente del resultado de la sesión."
    ],
    inc: [
      "Sobre los fármacos y la exposición|Los antidepresivos impiden aprender en la exposición|El alprazolam a demanda debe evitarse|Conviene preguntar también por el alcohol|A dosis estable, los antidepresivos son compatibles con la exposición."
    ],
    seq: [],
    cls: [ "Durante una terapia de exposición|Compatible: antidepresivo a dosis estable|Evitar: benzodiacepina a demanda; alcohol previo" ] }
] }
);

// SAIMAP Psicología · Psicofarmacología · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Psicosis: dopamina, fármacos y vida cotidiana", cap: 6, pir: "alta", mods: [
  { t: "Dopamina, glutamato y un mundo demasiado significativo",
    tip: "Lo más replicado en la esquizofrenia es un exceso de síntesis y liberación de dopamina en el estriado, sobre todo en su parte asociativa. Según Kapur, esa dopamina a destiempo da importancia a detalles neutros, y el delirio sería la explicación de esa sensación. Los antipsicóticos actúan después del problema: bajan el volumen, pero no corrigen la fuente. El bloqueo del NMDA añade la pista del glutamato.",
    v: [
      "Síntomas positivos=Delirios y alucinaciones, los que más responden a los fármacos",
      "Síntomas negativos=Abulia, alogia, anhedonia, asocialidad y afecto aplanado",
      "Saliencia aberrante=Dar importancia a estímulos neutros por dopamina desregulada",
      "Versión I=Hipótesis dopaminérgica de un exceso general de dopamina",
      "Versión II=Exceso en la vía mesolímbica y defecto en la mesocortical",
      "Versión III=Muchas causas convergen en un exceso de dopamina en el estriado",
      "Hipótesis glutamatérgica=Receptor NMDA poco activo en ciertas interneuronas",
      "Gen C4=Gen implicado en la poda de sinapsis de la adolescencia"
    ],
    g: [
      "El puente entre la dopamina y el delirio lo propuso ___ en 2003.|Kapur|Davis|Carlsson",
      "La iclepertina, basada en el glutamato, ___ en tres ensayos de fase III.|fracasó|triunfó|se detuvo",
      "En la esquizofrenia predominan las alucinaciones ___.|auditivas|visuales|olfativas",
      "La fenciclidina y la ketamina bloquean el receptor ___.|NMDA|D2|5-HT2A",
      "Los antipsicóticos actúan ___ del punto donde está la alteración dopaminérgica.|después|antes|en lugar"
    ],
    tf: [
      "Los antipsicóticos corrigen el exceso de síntesis de dopamina.|F|Bloquean el receptor, es decir, actúan después. Frenan el mensaje, no al que lo envía.",
      "La ketamina puede provocar en personas sanas síntomas positivos, negativos y cognitivos.|V",
      "La hipótesis actual sostiene que hay un exceso de dopamina en todo el cerebro.|F|Esa es la primera versión. Hoy se localiza en el estriado, y en la corteza se supone un defecto.",
      "La creencia delirante puede persistir sin la emoción que la alimentaba.|V"
    ],
    q: [
      "Un joven empieza a sentir que las matrículas de los coches le envían señales. ¿Qué concepto lo describe?|Saliencia aberrante|Sesgo emocional|Extinción del miedo|Un detalle neutro se vuelve muy significativo. El delirio sería la explicación que construye después.",
      "Tras seis semanas de tratamiento, una paciente dice: «sigo creyéndolo, pero ya no me preocupa tanto». ¿Qué indica?|El fármaco atenúa la importancia|El fármaco no ha hecho efecto|El delirio era una simulación|El antipsicótico «baja el volumen». En la creencia que queda hay espacio para el trabajo psicológico.",
      "¿Qué distingue la experiencia con psicodélicos de la psicosis de la esquizofrenia?|La persona suele saber que es la sustancia|Las voces son el síntoma predominante|El receptor implicado es el NMDA|Las alteraciones son sobre todo visuales y se conserva la distancia. Actúan sobre el 5-HT2A.",
      "¿Por qué tiene mal balance práctico la hipótesis glutamatérgica?|Ningún fármaco suyo ha llegado a la clínica|Ningún estudio apoya el papel del NMDA|Ningún síntoma negativo se relaciona con ella|Tiene buen respaldo teórico, pero los fármacos basados en ella han fracasado hasta ahora."
    ],
    inc: [
      "Sobre la vulnerabilidad a la psicosis|Depende en exclusiva de los genes|La adversidad y la migración influyen|El cannabis aumenta el riesgo|Influyen también el parto, la adversidad, la migración y el cannabis."
    ],
    seq: [ "De la dopamina al delirio según Kapur|Liberación de dopamina a destiempo>Detalles neutros se vuelven importantes>Búsqueda de una explicación>Idea delirante" ],
    cls: [ "Tipo de síntoma|Positivos: delirios; alucinaciones|Negativos: abulia; alogia; afecto aplanado" ] },
  { t: "Qué son y qué logran los antipsicóticos",
    tip: "Los típicos bloquean D2, los atípicos añaden el 5-HT2A y otros son agonistas parciales D2. El beneficio es moderado en la fase aguda y grande en la prevención de recaídas: 27 % frente a 64 % en un año. Como clase, los atípicos no son más eficaces que los típicos: cambian los efectos adversos. La xanomelina-trospio activa receptores muscarínicos sin bloquear D2.",
    v: [
      "Típicos de alta potencia=Como el haloperidol, con más síntomas motores",
      "Típicos de baja potencia=Como la clorpromazina, con más sedación e hipotensión",
      "Atípicos=Bloquean D2 y, en general, también 5-HT2A",
      "Agonista parcial D2=Estabiliza la señal en vez de bloquearla por completo",
      "Cariprazina=Superó a la risperidona en síntomas negativos predominantes",
      "Amisulprida=Atípico que no actúa sobre el receptor 5-HT2A",
      "CATIE=Estudio en el que el 74 % dejó el fármaco asignado antes de 18 meses",
      "Xanomelina-trospio=Activa los receptores muscarínicos M1 y M4"
    ],
    g: [
      "La respuesta aparece a partir de una ocupación D2 de alrededor del ___.|65 %|20 %|95 %",
      "Cerca del ___ de ocupación D2 aparecen sobre todo efectos motores.|80 %|50 %|30 %",
      "El NNT de los antipsicóticos para prevenir recaídas es de ___.|3|30|13",
      "En el CATIE, el antipsicótico antiguo que rindió como la mayoría fue la ___.|perfenazina|clorpromazina|pimozida",
      "En la comparación de Huhn et al. (2019), el más eficaz fue la ___.|clozapina|quetiapina|ziprasidona"
    ],
    tf: [
      "Los antipsicóticos tardan dos o tres semanas en tener cualquier efecto antipsicótico.|F|Hay mejoría antipsicótica en la primera semana, no solo sedación (Agid et al., 2003).",
      "El CUtLASS no halló ventajas de los antipsicóticos modernos en calidad de vida.|V",
      "Los típicos de baja potencia causan más síntomas motores que los de alta potencia.|F|Es al revés: los de alta potencia, como el haloperidol, causan más síntomas motores.",
      "La clozapina y la quetiapina funcionan con una ocupación D2 menor.|V"
    ],
    q: [
      "¿En qué destacan más los antipsicóticos?|En prevenir recaídas|En mejorar la memoria|En aliviar la abulia|En un año recayó el 27 % con fármaco y el 64 % con placebo, un NNT de 3.",
      "Una familia pide «uno de los modernos, que son mejores». ¿Qué respuesta es más rigurosa?|Cambian sobre todo los efectos adversos|Son mucho más eficaces en la fase aguda|Carecen de efectos adversos relevantes|CATIE y CUtLASS no hallaron superioridad como clase. Se elige según la persona.",
      "¿Qué caracteriza al aripiprazol, el brexpiprazol y la cariprazina?|El agonismo parcial D2|El bloqueo muscarínico|La ausencia de efecto sobre D2|Estabilizan la señal en lugar de bloquearla por completo.",
      "¿Qué efectos adversos destacaron con xanomelina-trospio a corto plazo?|Náuseas y vómitos|Rigidez y temblor|Aumento de peso|No dio síntomas motores ni aumento de peso relevantes, porque no bloquea D2."
    ],
    inc: [
      "Sobre la eficacia de los antipsicóticos|En la fase aguda el efecto es enorme|La prevención de recaídas es su gran baza|El sesgo de publicación infla algo el efecto|En la fase aguda es moderado: 0,47, o 0,38 tras corregir el sesgo de publicación."
    ],
    seq: [ "Qué aparece al aumentar la ocupación D2|Respuesta antipsicótica>Aumento de prolactina>Síntomas motores" ],
    cls: [ "Grupo de cada antipsicótico|Típicos: haloperidol; clorpromazina; perfenazina|Atípicos: olanzapina; risperidona; quetiapina|Agonistas parciales D2: aripiprazol; cariprazina" ] },
  { t: "Efectos adversos que el psicólogo puede ser el primero en ver",
    tip: "Los síntomas extrapiramidales siguen un calendario: distonía en horas o días, acatisia en días o semanas, parkinsonismo en semanas o meses y discinesia tardía en meses o años. Los anticolinérgicos no mejoran la discinesia tardía. La olanzapina y la clozapina son las que más afectan al metabolismo, y la risperidona, la paliperidona y la amisulprida, las que más elevan la prolactina.",
    v: [
      "Distonía aguda=Contracción muscular sostenida en las primeras horas o días",
      "Acatisia=Inquietud interna y necesidad de mover las piernas",
      "Parkinsonismo=Lentitud, rigidez, temblor y cara inexpresiva",
      "Discinesia tardía=Movimientos involuntarios tras meses o años, a veces irreversibles",
      "Síntomas negativos secundarios=Los debidos a fármacos, depresión o aislamiento",
      "Vigilancia metabólica=Peso, cintura, tensión, glucosa y lípidos",
      "Hiperprolactinemia=Falta de menstruación, secreción mamaria y pérdida ósea",
      "Lurasidona=Antipsicótico de los más neutros para el metabolismo"
    ],
    g: [
      "La distonía aguda cede con un ___.|anticolinérgico|antidepresivo|betabloqueante",
      "La discinesia tardía afecta sobre todo a la ___, la lengua y las manos.|boca|espalda|vista",
      "Los atípicos que más peso hacen ganar son la olanzapina y la ___.|clozapina|ziprasidona|lurasidona",
      "Los síntomas extrapiramidales se deben al bloqueo de la vía ___.|nigroestriada|mesolímbica|mesocortical",
      "El aripiprazol y la cariprazina encajan peor si hay que evitar la ___.|inquietud|diabetes|prolactina alta"
    ],
    tf: [
      "Los anticolinérgicos son el tratamiento de la discinesia tardía.|F|No la mejoran y pueden agravarla. Sirven en la distonía aguda.",
      "Subir la dosis del antipsicótico empeora la acatisia.|V",
      "Todos los atípicos tienen el mismo riesgo metabólico.|F|La olanzapina y la clozapina son las peores. El aripiprazol, la cariprazina, la lurasidona y la ziprasidona, las más neutras.",
      "La acatisia se asocia a un gran malestar y a riesgo de suicidio.|V"
    ],
    q: [
      "Doce horas después de tomar haloperidol, una joven sufre una contracción dolorosa del cuello. ¿Qué es?|Una distonía aguda|Una discinesia tardía|Una acatisia|El inicio en horas es la clave. Es muy alarmante, pero cede con un anticolinérgico.",
      "Samuel camina sin mover los brazos, tarda en levantarse y tiembla en reposo desde que le subieron la dosis. El equipo anota «síntomas negativos». ¿Qué hay que plantear?|Que sean secundarios al fármaco|Que sean primarios del trastorno|Que sean un signo de recuperación|El cuadro sugiere un parkinsonismo farmacológico, que tiene solución.",
      "Una mujer deja la risperidona sin explicar el motivo. ¿Qué efecto suele callarse por vergüenza?|Los cambios sexuales y menstruales|El temblor de las manos|La sequedad de boca|La risperidona eleva la prolactina. Preguntarlo de forma directa evita abandonos.",
      "Un paciente con diabetes necesita un antipsicótico. ¿Cuál encaja peor?|Olanzapina|Aripiprazol|Lurasidona|La olanzapina y la clozapina son las que más afectan al peso, la glucosa y los lípidos."
    ],
    inc: [
      "Sobre la prolactina|Sube sobre todo con aripiprazol|Su aumento puede causar pérdida ósea|Se eleva con la paliperidona|Sube con risperidona, paliperidona y amisulprida. El aripiprazol, agonista parcial, la eleva poco."
    ],
    seq: [ "Orden de aparición de los síntomas extrapiramidales|Distonía aguda>Acatisia>Parkinsonismo>Discinesia tardía" ],
    cls: [ "Riesgo metabólico|Alto: olanzapina; clozapina|Bajo: aripiprazol; ziprasidona; lurasidona" ] },
  { t: "Clozapina, inyectables y la decisión de seguir",
    tip: "Hay resistencia cuando fracasan dos antipsicóticos a dosis y tiempo adecuados: es la indicación principal de la clozapina, que también redujo la conducta suicida. Exige vigilar los neutrófilos y el estreñimiento, que puede ser mortal. Los inyectables aseguran la toma, aunque su ventaja depende del diseño del estudio. La retirada brusca es siempre la peor opción, y el fármaco no basta sin apoyo psicosocial.",
    v: [
      "Esquizofrenia resistente=Falta de respuesta a dos antipsicóticos adecuados",
      "Kane et al. (1988)=Ensayo con un 30 % de respuesta a clozapina y un 4 % a clorpromazina",
      "Neutropenia grave=Riesgo de la clozapina que afecta al 0,9 %",
      "Estreñimiento con clozapina=Parece un detalle menor y puede ser mortal",
      "Inyectable de larga duración=Antipsicótico de depósito cada varias semanas o meses",
      "Ensayo RADAR=Reducir la dosis dio más recaídas graves a los dos años",
      "Wunderink et al. (2013)=Estudio holandés con más recuperación tras reducir la dosis",
      "Intervención familiar=Tratamiento psicosocial que reduce las recaídas"
    ],
    g: [
      "No responde bien a los antipsicóticos entre el 20 y el ___ de las personas con esquizofrenia.|30 %|80 %|60 %",
      "Tras un primer episodio se aconseja el antipsicótico al menos uno o dos ___.|años|meses|trimestres",
      "La miocarditis por clozapina aparece en las primeras ___.|semanas|horas|décadas",
      "La psicosis ___ es una urgencia.|posparto|breve|delirante",
      "En Taipale et al. (2020), la menor mortalidad se dio con ___.|clozapina|haloperidol|placebo"
    ],
    tf: [
      "Los antipsicóticos acortan la vida de quienes los toman, según las cohortes finlandesas.|F|La mortalidad fue mayor en los periodos sin antipsicótico. Al ser observacional, no prueba que protejan.",
      "La clozapina redujo la conducta suicida más que la olanzapina.|V",
      "La pimozida es el tratamiento de elección demostrado del trastorno delirante.|F|Es una creencia heredada: casi no hay ensayos que la sostengan.",
      "Los estudios de antes y después exageran la ventaja de los inyectables.|V"
    ],
    q: [
      "Un hombre no ha mejorado con risperidona ni con olanzapina, bien tomadas y a dosis adecuadas. ¿Qué procede valorar?|La clozapina|Un tercer atípico cualquiera|Un antidepresivo tricíclico|Cumple el criterio de resistencia. Es el único fármaco con superioridad demostrada en ese caso.",
      "Una paciente tratada con clozapina comenta que lleva seis días sin ir al baño. ¿Qué haces?|Avisar al médico sin demora|Anotarlo para la próxima revisión|Explicarle que es irrelevante|El estreñimiento grave por clozapina puede ser mortal. Preguntar por él salva vidas.",
      "¿Por qué la ventaja de los inyectables es modesta en los ensayos?|Los participantes ya toman bien los comprimidos|Los inyectables contienen otra molécula|Los ensayos carecen de grupo de control|En los estudios de antes y después parece enorme, en parte por regresión a la media.",
      "¿Qué aporta la rehabilitación psicológica que el fármaco apenas da?|Mejora de lo negativo y lo cognitivo|Reducción de las alucinaciones agudas|Control de los neutrófilos|Son los síntomas que más limitan y los que menos responden a la medicación."
    ],
    inc: [
      "Sobre el tratamiento de las psicosis|Conviene discutir de frente el delirio|En la inducida por sustancias se retira la sustancia|El esquizoafectivo puede requerir un estabilizador|En el trastorno delirante lo esencial es construir una alianza sin discutir el delirio de frente."
    ],
    seq: [],
    cls: [ "Duración del trastorno|De un día a un mes: psicótico breve|De uno a seis meses: esquizofreniforme" ] }
] },
{ n: 14, t: "TDAH, autismo y discapacidad intelectual", cap: 7, pir: "alta", mods: [
  { t: "La atención necesita la dosis justa",
    tip: "El TDAH tiene una heredabilidad de alrededor del 75 % y ninguna prueba cerebral lo diagnostica. En la corteza prefrontal, la noradrenalina refuerza la señal a través de los receptores α2A y la dopamina reduce el ruido a través de los D1, con una relación en U invertida. Por eso una dosis excesiva empeora, y responder bien a un estimulante no confirma el diagnóstico.",
    v: [
      "U invertida=Relación en la que tanto el defecto como el exceso empeoran el resultado",
      "Receptores α2A=Vía por la que la noradrenalina refuerza la señal",
      "Receptores D1=Vía por la que la dopamina reduce el ruido",
      "Shaw et al. (2007)=Observaron un retraso de unos tres años en la maduración cortical",
      "Barkley=Propuso un fallo en la inhibición como núcleo del TDAH",
      "Aversión a la demora=Modelo de Sonuga-Barke sobre la preferencia por lo inmediato",
      "Volkow et al. (2001)=Mostraron que el metilfenidato oral eleva la dopamina estriatal",
      "Arnsten=Autora del modelo de las catecolaminas en la corteza prefrontal"
    ],
    g: [
      "La heredabilidad del TDAH ronda el ___.|75 %|25 %|50 %",
      "Un exceso de catecolaminas, como en el ___ intenso, también empeora el rendimiento prefrontal.|estrés|sueño|ejercicio",
      "En el TDAH, la corteza alcanzaba su grosor máximo unos ___ años más tarde.|tres|diez|seis",
      "El «lo veo como un zombi» puede indicar una dosis ___.|alta|baja|olvidada",
      "El metilfenidato oral aumenta la dopamina ___, sin la subida de la euforia.|despacio|de golpe|de forma permanente"
    ],
    tf: [
      "Que un niño mejore con un estimulante confirma que tiene TDAH.|F|También mejora un poco la atención de personas sin TDAH.",
      "El efecto calmante de un estimulante no es paradójico: mejora el control.|V",
      "Que un niño con TDAH pase una hora construyendo demuestra que es falta de voluntad.|F|El interés, la novedad y la recompensa inmediata elevan la señal por sí mismos.",
      "Dormir poco o consumir cannabis puede imitar un TDAH.|V"
    ],
    q: [
      "Una madre cuenta que su hijo está apagado y rígido desde que le subieron el metilfenidato. ¿Qué conviene hacer?|Comunicarlo al médico, por dosis alta|Esperar, porque es el efecto buscado|Retirarlo en casa esa misma tarde|Con un exceso de catecolaminas, la corteza prefrontal rinde peor: es la otra rama de la U invertida.",
      "Un adolescente ansioso que duerme cinco horas no se concentra. ¿Qué riesgo tiene darle un estimulante sin más?|Empeorar el insomnio y la ansiedad|Anular su respuesta a la terapia|Provocar una discinesia tardía|El diagnóstico diferencial importa: el sueño y la ansiedad pueden imitar un TDAH.",
      "¿Qué hace la noradrenalina en la corteza prefrontal a través de los α2A?|Refuerza la señal relevante|Elimina la memoria de trabajo|Aumenta el ruido de fondo|La dopamina, a través de los D1, reduce el ruido.",
      "¿Qué estrategia sin fármacos encaja con la aversión a la demora?|Dar recompensas inmediatas|Retrasar todos los premios|Alargar las tareas escolares|También ayudan los apoyos externos y dividir las tareas."
    ],
    inc: [
      "Sobre el cerebro en el TDAH|Una resonancia permite diagnosticarlo|Hay diferencias medias entre grupos|Se han implicado el cerebelo y el estriado|Hay diferencias de grupo, pero ninguna prueba cerebral diagnostica a una persona concreta."
    ],
    seq: [ "Efecto de aumentar las catecolaminas prefrontales|Nivel bajo con distracción>Nivel óptimo con buen control>Nivel excesivo con peor rendimiento" ],
    cls: [] },
  { t: "Estimulantes y no estimulantes: qué hacen y qué sabemos",
    tip: "El metilfenidato bloquea la recaptación de dopamina y noradrenalina. La anfetamina, además, las libera. La atomoxetina inhibe el NET y la guanfacina activa los α2A: no son estimulantes. La eficacia a corto plazo es de las mayores de la psiquiatría, pero en el MTA las diferencias entre grupos habían desaparecido a los 6–8 años. Se vigilan peso, talla, tensión y pulso.",
    v: [
      "Metilfenidato=Estimulante que bloquea el DAT y el NET",
      "Lisdexanfetamina=Profármaco de la dexanfetamina, de inicio gradual",
      "Atomoxetina=Inhibidor del NET, no estimulante, con efecto en 4–8 semanas",
      "Guanfacina=Agonista α2A que no debe suspenderse de golpe",
      "Cortese et al. (2018)=Comparación de 133 ensayos de fármacos para el TDAH",
      "Estudio MTA=Comparó medicación, terapia conductual, ambas y atención habitual",
      "Storebø et al. (2023)=Revisión Cochrane que calificó la certeza de muy baja",
      "Entrenamiento a padres=Primera opción en preescolares con TDAH"
    ],
    g: [
      "La anfetamina vacía las vesículas e ___ el transportador.|invierte|destruye|protege",
      "Al ponderar la tolerancia, Cortese et al. prefieren el ___ en niños.|metilfenidato|bupropión|modafinilo",
      "En adultos, los autores prefieren las ___.|anfetaminas|benzodiacepinas|sales de litio",
      "En el MTA, quienes tomaron estimulantes de forma constante midieron unos ___ cm menos.|2,5|12|0,1",
      "La atomoxetina lleva una advertencia sobre ___ en menores.|ideación suicida|convulsiones|aumento de peso"
    ],
    tf: [
      "La atomoxetina es un estimulante de acción larga.|F|No es un estimulante: inhibe el transportador de noradrenalina y tarda de 4 a 8 semanas.",
      "En registros amplios, tratar el TDAH se asocia a menos problemas con sustancias.|V",
      "El MTA demostró que la medicación mantiene su ventaja a los ocho años.|F|A los 6–8 años no había diferencias entre los grupos iniciales.",
      "En adultos, los fármacos reducen los síntomas, pero influyen poco en la calidad de vida.|V"
    ],
    q: [
      "¿Qué diferencia a las anfetaminas del metilfenidato?|Además de bloquear, liberan|Solo actúan sobre la serotonina|Carecen de efecto sobre el sueño|Entran en la neurona, vacían las vesículas e invierten el transportador.",
      "Un niño de cuatro años recibe un diagnóstico de TDAH. ¿Qué se recomienda primero?|Entrenamiento a padres|Metilfenidato a dosis baja|Atomoxetina por la noche|En edad escolar se añade la intervención educativa y, según la gravedad, el fármaco.",
      "Una universitaria sin TDAH toma un estimulante ajeno para estudiar de noche. ¿Qué es más exacto decirle?|El beneficio es pequeño y pierde sueño|El beneficio es grande y sin riesgos|El beneficio se nota solo a largo plazo|El sueño consolida lo aprendido. Además hay riesgos cardiacos y legales.",
      "¿Por qué el seguimiento del MTA no prueba que el fármaco pierda efecto?|Muchos habían cambiado de tratamiento|Muchos carecían de diagnóstico inicial|Muchos habían tomado siempre placebo|El dato enfría la idea de una solución duradera, pero los grupos ya no eran los iniciales."
    ],
    inc: [
      "Sobre los efectos de los estimulantes|Suelen aumentar el apetito|Pueden causar insomnio|Elevan el pulso y la tensión|Reducen el apetito. Por eso se controlan el peso y la talla."
    ],
    seq: [],
    cls: [ "Tipo de fármaco para el TDAH|Estimulantes: metilfenidato; lisdexanfetamina|No estimulantes: atomoxetina; guanfacina" ] },
  { t: "Autismo: tratar lo que acompaña, no lo que define",
    tip: "Ningún fármaco mejora los rasgos nucleares del autismo: ni los ISRS ni la oxitocina lo han logrado. Sí pueden tratarse problemas asociados, como la irritabilidad grave con risperidona o aripiprazol, o el insomnio con melatonina. Antes de medicar una conducta hay que preguntarse para qué sirve: dolor, comunicación, sobrecarga sensorial, cambios o consecuencias.",
    v: [
      "Rasgos nucleares=Comunicación social y patrones repetitivos, sin fármaco eficaz",
      "Risperidona en el autismo=Reduce la irritabilidad, la agresión y las autolesiones",
      "Oxitocina intranasal=No superó al placebo en un ensayo con 290 menores",
      "Melatonina pediátrica=Añadió unos 32 minutos de sueño frente al placebo",
      "Análisis funcional=Estudio de antecedentes y consecuencias que mantienen una conducta",
      "McCracken et al. (2002)=Ensayo de risperidona con 101 niños durante ocho semanas",
      "Sobrecarga sensorial=Luces, ruidos o etiquetas que pueden desencadenar una conducta",
      "Tratamientos sin base=Quelantes, dióxido de cloro o dietas sin intolerancia demostrada"
    ],
    g: [
      "Con risperidona respondió el 69 % y con placebo, el ___.|12 %|49 %|65 %",
      "El metilfenidato ayuda ___ en el autismo con TDAH que en el TDAH solo.|menos|más|igual",
      "En ocho semanas, la risperidona añadió ___ kg de peso.|2,7|0,8|9,5",
      "Además de la risperidona, la irritabilidad grave se trata con ___.|aripiprazol|oxitocina|fluoxetina",
      "Si morder permite evitar una tarea, la conducta se ___.|mantendrá|extinguirá|olvidará"
    ],
    tf: [
      "La risperidona mejora la comunicación social en el autismo.|F|Trata la irritabilidad y la agresividad graves, no los rasgos nucleares.",
      "Los ISRS no mostraron eficacia en niños para los rasgos del autismo.|V",
      "La melatonina debe acompañarse de rutinas de sueño adaptadas.|V",
      "La oxitocina intranasal es el primer fármaco eficaz para los rasgos nucleares.|F|No superó al placebo en el ensayo de Sikich et al. (2021)."
    ],
    q: [
      "Leo, de 9 años, con autismo y sin lenguaje oral, se golpea la mandíbula al comer y al acostarse. ¿Qué hay que descartar primero?|Un dolor dental|Un trastorno del ánimo|Una falta de límites|El patrón apunta a dolor. Un antipsicótico lo habría silenciado sin resolverlo.",
      "¿Qué pregunta define un análisis funcional?|¿Qué ocurre antes y después de la conducta?|¿Qué fármaco la reduce con más rapidez?|¿Qué gen explica que aparezca?|Antecedentes y consecuencias muestran para qué sirve la conducta.",
      "Unos padres comentan que dan dióxido de cloro a su hija. ¿Cómo conviene responder?|Informar del peligro sin juzgarlos|Ignorarlo para no romper la alianza|Recomendar una dosis más baja|Es un producto peligroso y sin base. Preguntar sin juzgar facilita que cuenten lo que usan.",
      "¿Qué coste tuvo la risperidona en el ensayo de McCracken et al.?|Un aumento de peso|Una pérdida de lenguaje|Un retraso de la talla|Fueron 2,7 kg en ocho semanas, frente a 0,8 kg con placebo."
    ],
    inc: [
      "Sobre los fármacos en el autismo|Existen varios para los rasgos nucleares|La melatonina ayuda a dormir|El aripiprazol reduce la irritabilidad|Ningún fármaco mejora la comunicación social ni los patrones repetitivos."
    ],
    seq: [],
    cls: [ "¿Se puede tratar con fármacos en el autismo?|Sí: irritabilidad grave; insomnio; TDAH añadido|No: comunicación social; patrones repetitivos" ] },
  { t: "Discapacidad intelectual y conducta: cuándo menos es más",
    tip: "Las personas con discapacidad intelectual reciben más medicación de la que justifican sus diagnósticos. En Tyrer et al. (2008) el placebo no fue peor que los antipsicóticos para la agresividad. El eclipse diagnóstico lleva a atribuirlo todo a la discapacidad. El uso prudente exige descartar causas físicas, definir y medir la conducta, fijar una revisión y saber retirar.",
    v: [
      "Eclipse diagnóstico=Atribuir a la discapacidad síntomas de otro problema",
      "STOMP=Programa británico para reducir la sobremedicación",
      "Sheehan et al. (2015)=Cohorte de 33.016 adultos, el 49 % con algún psicofármaco",
      "Tyrer et al. (2008)=Ensayo en que el placebo no fue peor que los antipsicóticos",
      "Inercia terapéutica=Mantener un fármaco cuyo motivo nadie recuerda",
      "Lectura fácil=Apoyo para que la persona participe en la decisión",
      "Intervención multisistémica=Primera línea, con el entrenamiento a padres, en el trastorno disocial",
      "Conducta desafiante=Motivo habitual de receta de antipsicóticos en la discapacidad intelectual"
    ],
    g: [
      "Ante una conducta nueva, lo primero es descartar causas ___.|físicas|genéticas|legales",
      "En los trastornos de conducta, la risperidona debería ser una medida ___.|temporal|permanente|preventiva",
      "Las personas con discapacidad intelectual tienen ___ sensibilidad a los efectos adversos.|más|menos|la misma",
      "La acatisia puede presentarse como ___ en quien no puede contarla.|agresión|somnolencia|apatía",
      "Si hay TDAH, tratarlo suele ___ la agresividad.|reducir|aumentar|ocultar"
    ],
    tf: [
      "La agresión bajó en los tres grupos del ensayo de Tyrer et al. (2008).|V",
      "Retirar un fármaco innecesario no es una decisión terapéutica.|F|También lo es. Conviene revisar cada cierto tiempo si sigue haciendo falta.",
      "Todos los que tomaban antipsicóticos en la cohorte británica tenían una enfermedad mental grave.|F|Gran parte no tenía registrada ninguna enfermedad mental grave.",
      "Los registros de conducta del psicólogo son la mejor prueba de si un fármaco funciona.|V"
    ],
    q: [
      "Rubén, con discapacidad intelectual, camina sin parar y empuja a quien lo detiene desde que le subieron el antipsicótico. ¿Qué hipótesis hay que llevar al psiquiatra?|Una acatisia|Una discinesia tardía|Un síndrome de Korsakoff|Subir la dosis lo empeoraría. Los registros de la conducta ayudan a bajarla.",
      "Una mujer con síndrome de Down lleva un mes triste y sin apetito. El equipo dice que «ella es así». ¿Qué error es?|Eclipse diagnóstico|Regresión a la media|Atribución externa|Se atribuye a la discapacidad lo que podría ser una depresión o un problema físico.",
      "Si se decide medicar una conducta desafiante, ¿qué hace falta?|Definirla, medirla y fijar una revisión|Empezar con la dosis máxima eficaz|Mantener el fármaco de por vida|Sin medidas, las dosis suben tras cada crisis y nunca bajan después.",
      "Nadie recuerda por qué se pautó hace ocho años un antipsicótico. ¿Qué puede aportar el psicólogo?|Reconstruir la historia de la pauta|Suspender él mismo la medicación|Añadir un segundo fármaco|Saber qué pasaba entonces y qué ha cambiado permite al médico decidir si sigue haciendo falta."
    ],
    inc: [
      "Sobre los trastornos de conducta|El antipsicótico es la primera línea|El entrenamiento a padres es clave|La risperidona aumenta el peso|La primera línea es psicosocial. La risperidona se reserva para algunos casos y por poco tiempo."
    ],
    seq: [ "Uso prudente ante una conducta desafiante|Descartar causas físicas>Análisis funcional y cambios en el entorno>Definir y medir la conducta>Fármaco a dosis baja>Revisar y, si procede, retirar" ],
    cls: [] }
] },
{ n: 15, t: "Alzhéimer, párkinson y otras enfermedades neurodegenerativas", cap: 7, pir: "alta", mods: [
  { t: "Alzhéimer: ganar un poco de tiempo",
    tip: "En el alzhéimer hay placas de β-amiloide fuera de las neuronas y ovillos de tau dentro, y los ovillos se corresponden mejor con el deterioro. Los anticolinesterásicos y la memantina alivian un poco, sin frenar la enfermedad. Ante la agitación, primero se busca la causa y se adapta el entorno: los antipsicóticos aumentan la mortalidad en la demencia.",
    v: [
      "Placas de β-amiloide=Depósitos que se acumulan fuera de las neuronas",
      "Ovillos de tau=Depósitos intraneuronales que se corresponden mejor con el deterioro",
      "Cascada amiloide=Hipótesis de Hardy y Higgins que sitúa el amiloide al principio",
      "APOE ε4=Variante genética que aumenta el riesgo de alzhéimer",
      "Anticolinesterásico=Fármaco que frena la degradación de la acetilcolina",
      "Rivastigmina=Inhibe la acetil y la butirilcolinesterasa, también en parche",
      "Galantamina=Inhibe la enzima y modula los receptores nicotínicos",
      "Memantina=Antagonista NMDA moderado para fases moderadas o graves"
    ],
    g: [
      "Las neuronas colinérgicas que se pierden proceden del núcleo basal de ___.|Meynert|Wernicke|Lewy",
      "El ensayo ___ estudió mantener el donepezilo en fases avanzadas.|DOMINO|LEAP|RADAR",
      "El antipsicótico con indicación en la agitación de la demencia es la ___.|risperidona|clozapina|quetiapina",
      "Los anticolinesterásicos mejoran unos 2,7 puntos en una escala de ___.|70|10|18",
      "Entre los efectos adversos del donepezilo están las náuseas y el pulso ___.|lento|rápido|irregular"
    ],
    tf: [
      "Muchas personas con placas de amiloide nunca desarrollan demencia.|V",
      "Los anticolinesterásicos frenan la pérdida de neuronas.|F|Son sintomáticos: alivian un poco sin frenar la enfermedad.",
      "La memantina se emplea sobre todo en la fase inicial y leve.|F|Se usa en fases moderadas y graves. En las leves y moderadas se usan los anticolinesterásicos.",
      "La mirtazapina no superó al placebo en la agitación de la demencia.|V"
    ],
    q: [
      "Un hombre con alzhéimer empieza a gritar por las noches. ¿Cuál es el primer paso?|Buscar dolor, infección o miedo|Iniciar un antipsicótico a dosis baja|Subir la dosis de memantina|Después se adapta el entorno y se forma a quien cuida. El fármaco se reserva para un riesgo o sufrimiento grave.",
      "Una paciente toma donepezilo y un anticolinérgico para la vejiga. ¿Qué problema hay?|Sus efectos se contrarrestan|Se produce un exceso de serotonina|Se duplica el riesgo de ARIA|Uno sube la acetilcolina y el otro la bloquea. Hay que comentarlo con el médico.",
      "¿Cómo actúa la memantina?|Reduce el ruido y deja pasar la señal|Aumenta la liberación de glutamato|Elimina las placas de amiloide|Bloquea el canal NMDA ante una activación de fondo excesiva y se aparta cuando llega una señal intensa.",
      "¿Qué conviene decir a una familia al iniciar un anticolinesterásico?|Que puede dar algunos meses de estabilidad|Que la enfermedad quedará detenida|Que recuperará los recuerdos perdidos|En algunas personas no se nota cambio. Decirlo al empezar evita la sensación de fracaso."
    ],
    inc: [
      "Sobre los antipsicóticos en la demencia|Reducen la mortalidad de los pacientes|Aumentan el riesgo de ictus|Se usan a dosis bajas y poco tiempo|Aumentan la mortalidad: 3,5 % frente a 2,3 % en unas doce semanas."
    ],
    seq: [ "Actuación ante la agitación en la demencia|Buscar la causa>Adaptar el entorno y formar a quien cuida>Fármaco breve solo si hay riesgo grave" ],
    cls: [ "Mecanismo de los fármacos del alzhéimer|Anticolinesterásicos: donepezilo; rivastigmina; galantamina|Antagonista NMDA: memantina" ] },
  { t: "Anticuerpos contra el amiloide: ¿cuánto es suficiente?",
    tip: "Lecanemab y donanemab eliminan el amiloide y frenan algo el declive: en el ensayo de lecanemab, 0,45 puntos sobre 18, o un 27 % en términos relativos. Su riesgo propio son las ARIA. Reducir el amiloide es una variable subrogada que no garantiza el beneficio clínico. Catorce factores modificables explicarían cerca del 45 % de los casos de demencia en la población.",
    v: [
      "Lecanemab=Anticuerpo que redujo el declive 0,45 puntos sobre 18",
      "Donanemab=Anticuerpo que puede suspenderse al desaparecer el amiloide",
      "Aducanumab=Anticuerpo abandonado por su fabricante en 2024",
      "ARIA=Edema o microhemorragias cerebrales asociados a los anticuerpos",
      "Variable subrogada=Indicador que sustituye al beneficio clínico y puede no coincidir",
      "PiB=Trazador que muestra el amiloide en un PET",
      "CDR-SB=Escala de 18 puntos usada en el ensayo de lecanemab",
      "Livingston et al. (2024)=Informe sobre catorce factores modificables de demencia"
    ],
    g: [
      "Con donanemab, el edema cerebral apareció en el ___.|24 %|2 %|70 %",
      "En Europa se excluye a quienes tienen dos copias de ___.|APOE ε4|CAG|CYP2D6",
      "La ___, usada en la diabetes y la obesidad, no frenó el alzhéimer en dos ensayos.|semaglutida|metformina|insulina",
      "La diferencia de 0,45 puntos equivale a un ___ menos de declive en términos relativos.|27 %|72 %|5 %",
      "Entre los factores modificables de demencia está la ___.|hipoacusia|miopía|zurdera"
    ],
    tf: [
      "Reducir el amiloide garantiza una mejoría clínica.|F|Varios fármacos lo redujeron sin que los pacientes mejoraran. Es una variable subrogada.",
      "La mayoría de las ARIA no da síntomas.|V",
      "El 45 % de los factores modificables es la probabilidad de que una persona evite la demencia.|F|Es una cifra colectiva, no una probabilidad individual.",
      "La revisión Cochrane de 2026 fue criticada por mezclar anticuerpos muy distintos.|V"
    ],
    q: [
      "Un titular anuncia «un 27 % menos de declive» con lecanemab. ¿Qué dato falta?|La diferencia absoluta|El nombre del fabricante|El mecanismo del fármaco|Son 0,45 puntos sobre 18 a los 18 meses. Ambas cifras son correctas y producen impresiones distintas.",
      "Una mujer con alzhéimer leve pregunta por qué tendría que hacerse resonancias con estos fármacos. ¿Qué vigilan?|Edemas y pequeñas hemorragias|El volumen del hipocampo|La cantidad de ovillos de tau|Son las ARIA. La mayoría no da síntomas, pero algunas son graves.",
      "¿Qué ocurrió con el aducanumab?|Rechazado en Europa y abandonado|Autorizado en Europa y financiado|Retirado por causar corea|Se autorizó en Estados Unidos en 2021 con gran polémica y su fabricante lo abandonó en 2024.",
      "¿Qué enseñanza metodológica deja esta historia?|Un biomarcador no equivale a beneficio|Un ensayo grande no necesita placebo|Un efecto relativo basta para decidir|Es el problema de las variables subrogadas: se suponen ligadas al beneficio, pero pueden no coincidir."
    ],
    inc: [
      "Sobre los anticuerpos antiamiloide|Se indican en fases avanzadas|Exigen infusiones periódicas|Requieren un estudio genético previo|Los ensayos se hicieron en personas con enfermedad temprana."
    ],
    seq: [],
    cls: [ "Dos formas de contar el ensayo de lecanemab|Términos relativos: 27 % menos de declive|Términos absolutos: 0,45 puntos sobre 18" ] },
  { t: "Párkinson: reponer dopamina y vigilar la conducta",
    tip: "En el párkinson mueren neuronas dopaminérgicas de la sustancia negra: la vía directa, que facilita el movimiento, se debilita, y la indirecta, que lo frena, se refuerza. La levodopa con carbidopa o benserazida es lo más eficaz, y retrasarla no protege. Los agonistas dopaminérgicos pueden causar trastornos del control de impulsos: hay que preguntarlo abiertamente. El haloperidol está contraindicado.",
    v: [
      "Cuerpos de Lewy=Inclusiones de α-sinucleína en las neuronas",
      "Vía directa=Circuito que facilita el movimiento a través de receptores D1",
      "Vía indirecta=Circuito que frena el movimiento, reforzado en el párkinson",
      "Levodopa=Precursor de la dopamina, el fármaco más eficaz en el párkinson",
      "Fenómeno on-off=Oscilaciones bruscas entre buena movilidad y bloqueo",
      "Pramipexol=Agonista dopaminérgico ligado a problemas de control de impulsos",
      "Opicapona=Inhibidor de la COMT que puede aumentar las discinesias",
      "Ensayo LEAP=Comparó empezar ya la levodopa o esperar diez meses"
    ],
    g: [
      "Con agonistas, el ___ tuvo algún trastorno del control de impulsos.|17,1 %|1,7 %|71 %",
      "La levodopa se combina con carbidopa o ___.|benserazida|rasagilina|entacapona sola",
      "Ante una psicosis en el párkinson, el antipsicótico con mejor respaldo es la ___.|clozapina|risperidona|perfenazina",
      "Años antes de los síntomas motores puede aparecer una pérdida de ___.|olfato|oído|visión",
      "Los anticolinérgicos como el ___ deben evitarse en mayores.|biperideno|pramipexol|safinamida"
    ],
    tf: [
      "Conviene reservar la levodopa para el final porque se gasta.|F|En LEAP empezar antes no empeoró la evolución. El efecto se acorta porque la enfermedad avanza.",
      "La mayoría de los pacientes no cuenta los problemas de control de impulsos.|V",
      "El haloperidol es una buena opción para las alucinaciones en el párkinson.|F|Está contraindicado: bloquea la poca dopamina que queda.",
      "En PD MED, la calidad de vida fue algo mejor al empezar con levodopa.|V"
    ],
    q: [
      "Andrés, de 63 años, gasta miles de euros en subastas desde que toma pramipexol. ¿Qué es lo más probable?|Un efecto adverso del fármaco|Un trastorno de personalidad|Un síntoma normal de la edad|Es conocido y reversible. Se ajusta la medicación, que nunca debe suspenderse de golpe.",
      "¿Qué ocurre en las vías del estriado cuando falta dopamina?|Se refuerza el freno|Se refuerza el acelerador|Se anulan ambas vías|La vía directa se debilita y la indirecta se refuerza. El tálamo queda inhibido.",
      "Una persona con párkinson empieza a ver figuras en su casa. ¿Qué se revisa primero?|Los fármacos dopaminérgicos|La graduación de las gafas|La dosis de antidepresivo|Pueden causar alucinaciones. Si hace falta un antipsicótico, se recurre a la clozapina a dosis muy bajas.",
      "¿Por qué se acorta el efecto de la levodopa con los años?|Quedan menos neuronas que almacenen|El fármaco pierde potencia al guardarse|El hígado deja de absorberlo|Se debe al avance de la enfermedad, no a que el fármaco se gaste."
    ],
    inc: [
      "Sobre el tratamiento del párkinson|La levodopa frena la muerte neuronal|La rasagilina inhibe la MAO-B|La amantadina puede causar confusión|La levodopa es sintomática: ni frena la enfermedad ni la acelera."
    ],
    seq: [ "De la falta de dopamina a la lentitud|Muerte de neuronas de la sustancia negra>Menos dopamina en el estriado>Vía indirecta reforzada>Tálamo inhibido>Movimiento reducido" ],
    cls: [ "Grupo de cada antiparkinsoniano|Agonistas dopaminérgicos: pramipexol; rotigotina|Inhibidores de la MAO-B: rasagilina; safinamida|Inhibidores de la COMT: opicapona; entacapona" ] },
  { t: "Cuerpos de Lewy, frontotemporal y Huntington",
    tip: "La demencia con cuerpos de Lewy responde bien a los anticolinesterásicos, pero tiene una hipersensibilidad grave a los antipsicóticos. En la frontotemporal los anticolinesterásicos no sirven y pueden empeorar la conducta. En la enfermedad de Huntington falla al principio la vía indirecta y aparece la corea. La tetrabenazina la reduce, con riesgo de depresión e ideación suicida.",
    v: [
      "Demencia con cuerpos de Lewy=Fluctuaciones, alucinaciones visuales y parkinsonismo",
      "Hipersensibilidad a antipsicóticos=Rigidez extrema y empeoramiento brusco en los cuerpos de Lewy",
      "Demencia frontotemporal=Empieza antes, con cambios de personalidad o del lenguaje",
      "Enfermedad de Huntington=Trastorno hereditario por repetición excesiva del triplete CAG",
      "Corea=Movimientos excesivos por pérdida del freno de la vía indirecta",
      "Tetrabenazina=Inhibidor de VMAT2 que reduce la corea, con riesgo de depresión",
      "Herencia autosómica dominante=Cada hijo tiene un 50 % de probabilidades de recibir el gen",
      "Consejo genético=Acompañamiento que respeta el derecho a no saber"
    ],
    g: [
      "En la enfermedad de Huntington degenera sobre todo el núcleo ___.|caudado|accumbens|tuberomamilar",
      "Si la demencia aparece en el primer ___ de los síntomas motores, se habla de cuerpos de Lewy.|año|mes|decenio",
      "En la demencia asociada al párkinson se usa la ___.|rivastigmina|memantina|tetrabenazina",
      "En la demencia frontotemporal se usan ISRS o ___ para la desinhibición.|trazodona|donepezilo|haloperidol",
      "La tetrabenazina bloquea el transportador ___.|VMAT2|SERT|NET"
    ],
    tf: [
      "Los anticolinesterásicos suelen ayudar en la demencia con cuerpos de Lewy.|V",
      "La memantina es eficaz en la demencia frontotemporal.|F|No ayudó en el ensayo de Boxer et al. (2013).",
      "En la enfermedad de Huntington temprana hay un exceso de actividad de la vía indirecta.|F|La vía indirecta se pierde. Su exceso es propio del párkinson.",
      "La tetrabenazina puede causar ideación suicida.|V"
    ],
    q: [
      "Una mujer de 76 años ve niños en el salón, se mueve despacio y tiene días buenos y malos. ¿Qué debe saber cualquier médico que la atienda?|Que un antipsicótico puede ser peligroso|Que un anticolinesterásico está prohibido|Que una benzodiacepina es lo indicado|El cuadro sugiere cuerpos de Lewy, con hipersensibilidad grave a los antipsicóticos.",
      "Un hijo de una persona con Huntington duda si hacerse la prueba. ¿Qué papel tiene el psicólogo?|Acompañar una decisión personal|Convencerle de que la haga|Desaconsejarla si es joven|Existe el derecho a no saber. La probabilidad de heredar el gen es del 50 %.",
      "¿En qué demencia es un error proponer donepezilo?|En la frontotemporal|En la de cuerpos de Lewy|En la de tipo alzhéimer leve|No sirve y puede empeorar la conducta.",
      "¿Qué contrapone mejor párkinson y Huntington?|Más freno frente a menos freno|Menos tau frente a más tau|Más serotonina frente a menos serotonina|En el párkinson la vía indirecta se refuerza y falta movimiento. En Huntington se pierde y sobra."
    ],
    inc: [
      "Sobre estas enfermedades|Los fármacos actuales detienen la degeneración|La frontotemporal puede empezar por la conducta|La corea es típica de Huntington|Todos los fármacos descritos son sintomáticos: ninguno detiene la pérdida de neuronas."
    ],
    seq: [],
    cls: [ "¿Anticolinesterásicos?|Suelen ayudar: cuerpos de Lewy; alzhéimer; demencia en párkinson|No indicados: frontotemporal" ] }
] },
{ n: 16, t: "De la primera dosis a la recuperación", cap: 8, pir: "alta", mods: [
  { t: "Por qué enganchan",
    tip: "Las sustancias adictivas elevan la dopamina en el accumbens por caminos distintos, y la velocidad de llegada al cerebro importa tanto como la molécula. El ciclo tiene tres etapas: atracón, abstinencia y anticipación. Con el tiempo se pasa del refuerzo positivo al negativo, crece el querer sin el gustar y el control pasa al estriado dorsal, el de los hábitos.",
    v: [
      "Olds y Milner=Vieron en 1954 que las ratas buscaban la estimulación eléctrica cerebral",
      "Di Chiara e Imperato=Mostraron el aumento de dopamina en el accumbens con las drogas",
      "Sensibilización del incentivo=Aumento del deseo por la droga sin aumento del placer",
      "Refuerzo negativo=Consumir para dejar de sentirse mal",
      "Refuerzo positivo=Consumir para sentirse bien",
      "Everitt y Robbins=Describieron el paso del acto voluntario al hábito",
      "MDMA=Sustancia que libera sobre todo serotonina",
      "Reducción de daños=Disminuye las consecuencias sin exigir la abstinencia"
    ],
    g: [
      "La cocaína ___ la recaptación de dopamina.|bloquea|invierte|acelera",
      "El control de la conducta pasa del estriado ventral al ___.|dorsal|lateral|medial",
      "La heredabilidad de la adicción ronda el ___.|40–60 %|5–10 %|90–95 %",
      "En el DSM-5, seis o más criterios indican un trastorno ___.|grave|leve|moderado",
      "El THC activa el receptor ___.|CB1|μ|5-HT3"
    ],
    tf: [
      "La mayoría de quienes prueban una sustancia desarrolla una adicción.|F|La mayoría no la desarrolla. Pesan la genética, el trauma, el inicio temprano y la falta de alternativas.",
      "Los psicodélicos clásicos producen poco refuerzo.|V",
      "El éxito del tratamiento se mide solo por la abstinencia total.|F|Reducir el consumo, seguir en tratamiento y seguir vivo también cuentan.",
      "La cocaína producía «subidón» al ocupar al menos el 47 % de los transportadores de dopamina.|V"
    ],
    q: [
      "Un hombre dice: «ya ni lo disfruto, pero no puedo parar». ¿Qué teoría lo explica mejor?|La sensibilización del incentivo|La tolerancia condicionada|La hipótesis neurotrófica|Crece el querer y no el gustar, según Robinson y Berridge (1993).",
      "Una mujer que empezó a beber para divertirse ahora bebe para no temblar. ¿Qué ha cambiado?|Del refuerzo positivo al negativo|Del refuerzo negativo al positivo|Del hábito al acto voluntario|Antes buscaba sentirse bien y ahora evita el malestar: el punto de equilibrio se ha desplazado.",
      "¿Qué defienden Volkow, Koob y McLellan (2016)?|Que es una enfermedad cerebral|Que es una elección como otra|Que se supera siempre sin ayuda|Heyman y otros recuerdan que muchas personas la superan sin tratamiento. El debate sigue abierto.",
      "Una persona cumple cinco criterios del DSM-5 para un trastorno por consumo. ¿Qué gravedad tiene?|Moderada|Leve|Grave|Dos o tres criterios indican un trastorno leve, cuatro o cinco, moderado, y seis o más, grave."
    ],
    inc: [
      "Sobre los mecanismos de las sustancias|El alcohol bloquea el GABA-A|La nicotina activa el receptor α4β2|Las anfetaminas liberan dopamina|El alcohol potencia el GABA-A e inhibe el NMDA."
    ],
    seq: [ "Ciclo de la adicción|Atracón e intoxicación>Abstinencia y malestar>Anticipación y ansia>Nuevo consumo" ],
    cls: [ "Sistema sobre el que actúa cada sustancia|GABA-A: alcohol; benzodiacepinas|Transportadores de monoaminas: cocaína; anfetaminas|Otros receptores: opioides; nicotina; THC" ] },
  { t: "Alcohol: salir con seguridad y mantenerse",
    tip: "La abstinencia alcohólica puede matar: convulsiones a las 24–48 horas y delírium tremens a las 48–96. Se trata con benzodiacepinas y con tiamina antes de la glucosa, para prevenir la encefalopatía de Wernicke. En el mantenimiento, la naltrexona resta placer a la bebida, el acamprosato ayuda a mantener la abstinencia y el disulfiram disuade sin quitar el deseo.",
    v: [
      "Delírium tremens=Forma grave de abstinencia alcohólica con confusión y fiebre",
      "Encefalopatía de Wernicke=Confusión, alteración ocular y marcha inestable por falta de tiamina",
      "Síndrome de Korsakoff=Amnesia grave y a menudo permanente",
      "Naltrexona=Antagonista opioide que resta placer a la bebida",
      "Acamprosato=Modula el glutamato y ayuda a mantener la abstinencia lograda",
      "Disulfiram=Disuasorio que provoca una reacción desagradable con el alcohol",
      "Nalmefeno=Modulador opioide a demanda para reducir el consumo",
      "Acetaldehído=Sustancia que se acumula al beber con disulfiram"
    ],
    g: [
      "La tiamina se administra siempre ___ de la glucosa.|antes|después|en lugar",
      "Si el hígado está dañado, en la desintoxicación se prefiere el ___.|lorazepam|diazepam|alprazolam",
      "El disulfiram inhibe la ___ deshidrogenasa.|aldehído|alcohol|succinato",
      "Las convulsiones de la abstinencia suelen aparecer a las ___ horas.|24–48|72–120|2–4",
      "La naltrexona no puede darse a quien toma ___.|opioides|ansiolíticos|anticonceptivos"
    ],
    tf: [
      "Quien bebe mucho a diario debería dejarlo de golpe esa misma noche.|F|Puede sufrir convulsiones y delírium tremens. Hay que derivarlo para una retirada segura.",
      "El disulfiram reduce el deseo de beber.|F|No lo reduce: disuade, porque la persona sabe que se sentirá mal si bebe.",
      "Hay que tratar a 11 personas con acamprosato para evitar que una vuelva a beber.|V",
      "En los ensayos ciegos, el disulfiram no muestra su eficacia.|V"
    ],
    q: [
      "Tres días después de dejar de beber, un hombre está confuso, ve insectos, suda y tiene fiebre. ¿Qué es?|Un delírium tremens|Una psicosis breve|Un síndrome de Korsakoff|Es una urgencia vital que suele aparecer entre las 48 y las 96 horas.",
      "¿Por qué es peligroso dejar el alcohol de golpe tras años de consumo?|Queda un cerebro sobreexcitado|Queda un exceso de GABA|Se acumula el acetaldehído|El cerebro había reducido el freno y reforzado el acelerador para compensar.",
      "Una paciente ya no bebe y quiere mantenerse así. No desea un fármaco que la castigue si bebe. ¿Cuál encaja?|El acamprosato|El disulfiram|La metadona|Ayuda a mantener la abstinencia ya lograda. El disulfiram es el aversivo.",
      "¿Por qué el disulfiram funciona en ensayos abiertos y no en ciegos?|Su efecto depende de saber que se toma|Su dosis es menor en los ensayos ciegos|Su absorción falla con el placebo|El ciego elimina la disuasión, que es su mecanismo."
    ],
    inc: [
      "Sobre el tratamiento del alcoholismo|Los fármacos se recetan en exceso|Las benzodiacepinas previenen convulsiones|La naltrexona ayuda a reducir atracones|Pese a tener cifras comparables a las de otros tratamientos, se recetan muy poco."
    ],
    seq: [ "Evolución de la abstinencia alcohólica grave|Temblor y sudor (6–24 h)>Convulsiones (24–48 h)>Delírium tremens (48–96 h)" ],
    cls: [ "Fármaco y mecanismo|Sistema opioide: naltrexona; nalmefeno|Glutamato: acamprosato|Aldehído deshidrogenasa: disulfiram" ] },
  { t: "Opioides: el tratamiento que reduce muertes",
    tip: "La sobredosis se reconoce por inconsciencia, pupilas muy contraídas y respiración lenta: naloxona y 112. La abstinencia, con pupilas dilatadas, rara vez mata, pero la pérdida de tolerancia posterior sí. La metadona y la buprenorfina reducen el riesgo de muerte a cerca de la mitad mientras dura el tratamiento. La buprenorfina dada demasiado pronto precipita la abstinencia.",
    v: [
      "Naloxona=Antagonista de urgencia que revierte la sobredosis",
      "Metadona=Agonista total de vida media larga y variable",
      "Buprenorfina=Agonista parcial con techo de depresión respiratoria",
      "Naltrexona=Antagonista que exige de 7 a 10 días sin opioides",
      "Abstinencia precipitada=La causada por un fármaco que desplaza al opioide del receptor",
      "Miosis=Pupilas contraídas, típicas de la sobredosis por opioides",
      "Midriasis=Pupilas dilatadas, típicas de la abstinencia de opioides",
      "Pérdida de tolerancia=Hace mortal la dosis de antes tras un ingreso o la prisión"
    ],
    g: [
      "La sobredosis de opioides mata por parada ___.|respiratoria|renal|hepática",
      "El efecto de la naloxona dura ___ que el de muchos opioides.|menos|más|igual",
      "La metadona puede alargar el intervalo ___.|QT|PR|ST",
      "Salir de ___ es un momento de máximo riesgo de sobredosis.|prisión|viaje|consulta",
      "La naloxona asociada a la buprenorfina disuade de ___.|inyectarla|tragarla|guardarla"
    ],
    tf: [
      "La metadona es cambiar una adicción por otra.|F|Mantiene una dependencia fisiológica, no la adicción, y el riesgo de muerte baja a cerca de la mitad.",
      "La abstinencia de opioides es más letal que la del alcohol.|F|La de opioides es muy penosa, pero rara vez mortal. La del alcohol sí puede matar.",
      "Las primeras semanas tras dejar el tratamiento con agonistas son las más peligrosas.|V",
      "Tomar un opioide para un dolor no equivale a una adicción.|V"
    ],
    q: [
      "Encuentras a una persona inconsciente, con pupilas puntiformes y respiración muy lenta. ¿Qué haces?|Dar naloxona y llamar al 112|Esperar a que despierte sola|Darle café y hacerla caminar|La naloxona dura poco: no hay que dejarla sola aunque despierte.",
      "Una persona que consumió heroína hace dos horas toma buprenorfina por su cuenta. ¿Qué es esperable?|Una abstinencia precipitada|Una euforia más intensa|Ningún efecto apreciable|Tiene gran afinidad y activa menos el receptor: desplaza a la heroína.",
      "¿Cuál es el punto débil de la naltrexona en la adicción a opioides?|Cuesta empezar a tomarla|Causa depresión respiratoria|Produce euforia al inicio|Exige de 7 a 10 días sin opioides. En Lee et al. (2018) la iniciaron el 72 %, frente al 94 % con buprenorfina.",
      "Un paciente estable con metadona recibe presiones de su familia para dejarla pronto. ¿Qué conviene explicar?|Que dejarla pronto aumenta el riesgo|Que dejarla pronto acelera la curación|Que la metadona ya no actúa al mes|El tratamiento protege mientras dura, y las primeras semanas sin él son las más peligrosas."
    ],
    inc: [
      "Sobre metadona y buprenorfina|La buprenorfina es un agonista total|La metadona retiene mejor en tratamiento|Ambas evitan la abstinencia|La buprenorfina es un agonista parcial. El agonista total es la metadona."
    ],
    seq: [ "Qué hacer ante una sobredosis de opioides|Reconocer los signos>Llamar al 112>Administrar naloxona>Vigilar sin dejarla sola" ],
    cls: [ "Sobredosis o abstinencia de opioides|Sobredosis: pupilas contraídas; respiración lenta; inconsciencia|Abstinencia: pupilas dilatadas; diarrea; bostezos" ] },
  { t: "Estimulantes, cannabis, tabaco y juego",
    tip: "No hay fármaco autorizado para la adicción a la cocaína, la metanfetamina, el cannabis o el juego. En los estimulantes lo más eficaz es el manejo de contingencias. En el tabaco sí hay fármacos eficaces: vareniclina, citisina, nicotina en parche más una forma rápida y bupropión. En el juego, el tratamiento de elección es la terapia cognitivo-conductual con control de estímulos y autoprohibición.",
    v: [
      "Manejo de contingencias=Refuerzo con incentivos de la abstinencia comprobada",
      "Cocaetileno=Compuesto tóxico para el corazón que surge al mezclar cocaína y alcohol",
      "Abstinencia de cannabis=Irritabilidad, insomnio y poco apetito en la primera semana",
      "Vareniclina=Agonista parcial α4β2 para dejar de fumar",
      "Citisina=Extracto vegetal de mecanismo parecido al de la vareniclina",
      "EAGLES=Estudio que no confirmó la alarma psiquiátrica de la vareniclina",
      "Terapia sustitutiva combinada=Parche de nicotina más una forma rápida, como los chicles",
      "Autoprohibición=Inscripción en el registro de acceso al juego"
    ],
    g: [
      "El manejo de contingencias es una aplicación del condicionamiento ___.|operante|clásico|vicario",
      "La abstinencia de cannabis aparece en el ___ de los consumidores habituales.|47 %|7 %|97 %",
      "La única adicción sin sustancia del DSM-5 es el ___.|juego|trabajo|móvil",
      "El antidepresivo con eficacia propia en el tabaquismo es el ___.|bupropión|citalopram|trazodona",
      "Lo que causa la mayor parte del daño del tabaco es el ___.|humo|parche|filtro"
    ],
    tf: [
      "Dejar de fumar empeora, de media, la ansiedad y el ánimo.|F|De media mejoran (Taylor et al., 2021), también en personas con trastornos mentales.",
      "El cannabis no produce síndrome de abstinencia.|F|Sí lo produce, con el pico en la primera semana.",
      "El parche con una forma rápida de nicotina supera a cada una por separado.|V",
      "La CIE-11 añade el trastorno por videojuegos.|V"
    ],
    q: [
      "Marta quiere dejar la cocaína y pide «una pastilla». ¿Qué tratamiento tiene mejor respaldo?|El manejo de contingencias|La metadona a dosis baja|Un antidepresivo tricíclico|No hay fármaco autorizado. Se premian los análisis negativos con vales o pequeños incentivos.",
      "Un paciente tratado con olanzapina quiere dejar de fumar. ¿Qué no debe olvidarse?|Avisar al médico por los niveles|Retirar antes el antipsicótico|Desaconsejarlo por su diagnóstico|Sin humo cesa la inducción del CYP1A2 y los niveles suben. Dejarlo es posible y beneficioso.",
      "Una mujer apostaba poco y ahora lo hace a diario. ¿Qué dato médico conviene preguntar?|Si toma fármacos dopaminérgicos|Si toma anticonceptivos orales|Si ha tomado antibióticos|Los agonistas dopaminérgicos pueden desencadenar juego patológico.",
      "¿Qué mostró EAGLES, con 8.144 participantes?|Que la vareniclina era segura|Que la vareniclina era ineficaz|Que la nicotina causaba psicosis|No se confirmó la alarma sobre depresión y suicidio. La mitad tenía un trastorno mental."
    ],
    inc: [
      "Sobre los tratamientos de estas adicciones|Los antidepresivos son eficaces en el juego|El THC elevado aumenta el riesgo de psicosis|La seguridad a largo plazo del cigarrillo electrónico se desconoce|En el juego, los antidepresivos no superan al placebo."
    ],
    seq: [],
    cls: [ "¿Hay fármaco autorizado?|Sí: tabaco; alcohol; opioides|No: cocaína; cannabis; juego" ] }
] }
);

SP.register(window.COURSE);
})({});
