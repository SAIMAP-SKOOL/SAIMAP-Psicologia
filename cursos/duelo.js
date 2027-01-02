(function(window){
// SAIMAP Psicología · Duelo patológico
// Contenido alineado con el temario SAIMAP «Duelo patológico: comprender, evaluar y acompañar la pérdida» (v1.0, enero de 2027).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no sustituye a la atención psicológica ni médica.
window.COURSE = {
  id: "duelo",
  title: "Duelo patológico: comprender, evaluar y acompañar la pérdida",
  short: "Duelo patológico",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Duelo-Patologico_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Mirar la pérdida de frente", from: 1, to: 3 },
    { n: 2, t: "Mapas para un territorio irregular", from: 4, to: 6 },
    { n: 3, t: "Cuando el duelo se atasca", from: 7, to: 9 },
    { n: 4, t: "Pérdidas y edades", from: 10, to: 12 },
    { n: 5, t: "Acompañar y tratar", from: 13, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Duelo patológico · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "La muerte escondida", cap: 1, pir: "baja", mods: [
  { t: "De morir en casa a morir lejos de la vista",
    tip: "Ariès describió cómo la muerte pasó de ser un suceso familiar y público a uno escondido en los hospitales. Gorer la llamó el nuevo tema tabú. Decir que una sociedad es tanatofóbica describe una tendencia, no un diagnóstico. Tampoco conviene idealizar el pasado: el luto riguroso costaba años de vida social.",
    v: [
      "Philippe Ariès=Historiador francés que describió el paso a una muerte escondida",
      "Geoffrey Gorer=Antropólogo que comparó el tabú de la muerte con el del sexo",
      "Pornografía de la muerte=Expresión de 1955 para señalar un tema del que no se habla ante los niños",
      "Muerte familiar y pública=La que ocurría en casa, con vecinos y un guion conocido",
      "Muerte escondida=La que ocurre en instituciones y deja la pena en privado",
      "Sociedad tanatofóbica=La que tiende a evitar la muerte; no es un diagnóstico",
      "Luto riguroso=Norma antigua que restaba años de vida social a las viudas",
      "Danza macabra=Pintura medieval en la que la muerte baila con todos los rangos"
    ],
    g: [
      "En el siglo XX la muerte pasó de la casa a los ___.|hospitales|conventos|teatros",
      "Según Gorer, la muerte ocupó el lugar de tabú que antes tenía el ___.|sexo|dinero|trabajo",
      "«Tanatofóbica» describe una tendencia ___, no un diagnóstico.|cultural|genética|neurológica",
      "Vemos miles de muertes en pantallas y muy pocas de ___.|cerca|noche|lejos",
      "El luto en el siglo XX se volvió más ___.|corto|largo|público"
    ],
    tf: [
      "Durante siglos, la muerte en casa seguía un guion que todos conocían.|V",
      "Tanatofobia social es una categoría de la CIE-11.|F|Es una descripción cultural, no un trastorno.",
      "El luto riguroso del pasado no tenía costes para las viudas.|F|Perdían años de vida social, lo quisieran o no.",
      "Ninguna familia encaja del todo en el cuadro de «antes» y «ahora».|V"
    ],
    q: [
      "Rosario veló a su abuelo en el comedor y su nieta nunca ha visto a un muerto. ¿Qué ilustra?|El cambio que describió Ariès|Un duelo prolongado en la nieta|Una fobia específica en la familia|La muerte pasó de ser un suceso familiar a quedar fuera de la vista.",
      "¿Qué quería decir Gorer con «pornografía de la muerte»?|Que era un nuevo tabú|Que se mostraba con respeto|Que los ritos eran demasiado largos|Ocupaba el lugar del sexo: un tema que no se trata delante de los niños.",
      "¿Cómo conviene usar la palabra «tanatofóbica»?|Con cautela, como tendencia|Como diagnóstico de una persona|Para describir a todos los países por igual|Cambia entre países, generaciones y familias.",
      "¿Qué idea evita idealizar el pasado?|El luto riguroso también costaba|Antes nadie moría en casa|Los niños no veían nunca a los muertos|Las viudas perdían vida social, lo quisieran o no."
    ],
    inc: [
      "Sobre la relación con la muerte|Ariès sostuvo que hoy es más pública que nunca|Gorer la consideró un tema tabú|El luto se ha acortado|Ariès dijo lo contrario: habló de una muerte escondida."
    ],
    seq: [],
    cls: [
      "¿Antes o ahora?|Antes: velatorio en casa; luto largo y con normas|Ahora: muerte en el hospital; pena privada"
    ] },
  { t: "El miedo a la muerte, entre la filosofía y el laboratorio",
    tip: "Becker propuso que parte de la cultura nos protege de saber que moriremos. La teoría del manejo del terror lo llevó al laboratorio y un metaanálisis dio r = ,35. Después, proyectos grandes no repitieron el efecto clásico. Aun así, el miedo a la muerte importa en la clínica y se ha propuesto como factor transdiagnóstico.",
    v: [
      "Ernest Becker=Autor que en 1973 ligó la cultura al hecho de saber que moriremos",
      "Teoría del manejo del terror=La cultura y la autoestima ayudan a soportar la conciencia de morir",
      "Saliencia de la mortalidad=Recordatorio experimental de que uno va a morir",
      "Greenberg, Pyszczynski y Solomon=Psicólogos que formularon la teoría del manejo del terror",
      "Burke et al. (2010)=Metaanálisis de 277 experimentos con un efecto moderado",
      "Klein et al. (2022)=Proyecto de muchos laboratorios que no repitió el hallazgo clásico",
      "Factor transdiagnóstico=Proceso compartido por varios trastornos distintos",
      "Falso positivo=Hallazgo que parece real y no se repite al comprobarlo"
    ],
    g: [
      "El recordatorio de la propia muerte se llama saliencia de la ___.|mortalidad|memoria|moralidad",
      "La teoría del manejo del terror se inspira en la obra de ___.|Becker|Bowlby|Worden",
      "El metaanálisis de 2010 reunió 277 ___.|experimentos|hospitales|países",
      "En 2022, varios laboratorios no lograron ___ el efecto clásico.|repetir|explicar|publicar",
      "El miedo a la muerte se ha propuesto como factor ___.|transdiagnóstico|hereditario|protector"
    ],
    tf: [
      "La teoría del manejo del terror es hoy un hecho establecido.|F|Su efecto más conocido no se ha replicado en proyectos recientes.",
      "Algunos laboratorios que no replicaron el efecto contaban con asesoría de autores de la teoría.|V",
      "Como falló la réplica, el miedo a la muerte es un invento.|F|Falló un experimento concreto; ese miedo sigue apareciendo en la clínica.",
      "Quien acompaña puede estar calmando su propio miedo cuando cambia de tema.|V"
    ],
    q: [
      "¿Qué predice la teoría si se recuerda a alguien que va a morir?|Que defenderá más sus creencias|Que perderá el interés por su grupo|Que aceptará mejor otras culturas|El recordatorio llevaría a proteger la propia visión del mundo.",
      "¿Qué lectura es más justa con los datos actuales?|La teoría está en duda|La teoría está demostrada|La teoría se ha prohibido|Un metaanálisis la apoyaba y las réplicas grandes no.",
      "¿Por qué Iverach et al. (2014) hablan de factor transdiagnóstico?|Aparece en varios trastornos|Solo se da en el duelo|Se mide con una resonancia|Se ha descrito en ansiedad por la salud, pánico y algunas depresiones.",
      "Una terapeuta mira el reloj cuando un paciente llora a su padre. ¿Qué le conviene preguntarse?|Qué le pasa a ella|Si el paciente exagera|Cuántas etapas le quedan|Quizá el miedo que calma sea el suyo."
    ],
    inc: [
      "Sobre la teoría del manejo del terror|La propuso Kübler-Ross|Se inspira en Becker|Habla de la cultura y la autoestima|Sus autores son Greenberg, Pyszczynski y Solomon."
    ],
    seq: [
      "Ordena la historia de la teoría|Becker escribe sobre la negación de la muerte>Se formula la teoría del manejo del terror>Un metaanálisis halla un efecto moderado>Varios laboratorios no lo replican"
    ],
    cls: [] },
  { t: "Lo que cuesta callar",
    tip: "Callar evita la incomodidad de los demás y la paga quien ha perdido a alguien. Se queda sola antes de tiempo, cree que lo suyo es raro y se mide con un calendario ajeno. También llega tarde la información: estar poco preparado para la muerte se asocia a un duelo peor.",
    v: [
      "Ventaja de callar=Nadie se siente incómodo en ese momento",
      "Coste de callar=Soledad, sensación de ser raro e información que llega tarde",
      "«¿Todavía estás así?»=Pregunta que da a entender que el duelo tiene un plazo",
      "Preparación para la muerte=Haber hablado y saber lo que viene; se asocia a un duelo mejor",
      "«No les importa»=Cómo suele leer el silencio quien está de duelo",
      "Calendario ajeno=Plazo que otros imponen a la pena de alguien",
      "«No le digas nada a la niña»=Frase que suele proteger al adulto de una conversación difícil",
      "Experiencia común callada=Oír la voz del muerto o reír en el velatorio, si nadie lo cuenta"
    ],
    g: [
      "Muchos conocidos no llaman porque no saben qué ___.|decir|cobrar|cocinar",
      "Si nadie cuenta sus experiencias, parecen señales de ___.|locura|valentía|egoísmo",
      "Estar poco ___ para la muerte se asocia a un duelo peor.|preparado|abrigado|ocupado",
      "La niña rellena los huecos con lo que ___.|imagina|estudia|sueña",
      "La gente suele ___ unas tres semanas después del funeral.|desaparecer|volver|escribir"
    ],
    tf: [
      "Los conocidos que no llaman siempre son indiferentes.|F|Muchos callan porque no saben qué decir.",
      "Enfadarse con la persona muerta es una experiencia común.|V",
      "Ocultar la muerte a una niña evita que note algo.|F|Ve las caras y completa lo que falta con su imaginación.",
      "Una frase breve al volver al trabajo puede evitar que alguien se sienta ignorado.|V"
    ],
    q: [
      "En la oficina de Marta nadie menciona la muerte de su padre. ¿Qué es probable que ella sienta?|Que les da igual|Que la están cuidando bien|Que ya ha terminado su duelo|La buena intención no se ve si nadie dice nada.",
      "¿Qué problema tiene «¿todavía estás así?»?|Supone un plazo|Es demasiado larga|Invita a hablar demasiado|Da a entender que el tiempo permitido ya ha vencido.",
      "¿Qué encontró la revisión con cuidadores (Nielsen et al., 2016)?|Poca preparación, peor duelo|Hablar de la muerte la adelanta|Cuidar en casa protege siempre|La baja preparación se asociaba a peor evolución.",
      "¿A quién protege a menudo el «no le digas nada a la niña»?|Al adulto|A la niña|A la persona que ha muerto|Le evita a él una conversación difícil."
    ],
    inc: [
      "Sobre el silencio en el duelo|Reduce el dolor de quien ha perdido a alguien|Puede interpretarse como desinterés|Afecta también a los menores|Lo que suele reducir es la incomodidad de los demás."
    ],
    seq: [],
    cls: [] },
  { t: "Volver a hablar de la muerte",
    tip: "La comisión de The Lancet de 2022 propuso devolver la muerte a la vida corriente. Se puede empezar por usar la palabra «muerto», hablar antes de que urja, nombrar a quien falta y formar a los adultos. Hablar no es obligatorio: hay quien vive la pena con discreción, y no hay nada que corregir.",
    v: [
      "Valor de la muerte=Título y tema del informe de The Lancet de 2022",
      "Usar la palabra=Decir «ha muerto» en vez de «se ha ido»",
      "Eufemismo=Expresión suave que puede confundir, sobre todo a un niño",
      "Hablar antes de que urja=Comentar con calma qué querría cada uno al final",
      "Nombrar a quien murió=Gesto que casi siempre se agradece, también meses después",
      "Educar sobre la muerte=Formar a los adultos para tratar el tema en clase",
      "Dejar sitio a la negativa=Aceptar que alguien no quiera hablar",
      "Discreción=Forma legítima de vivir la pena sin mostrarla"
    ],
    g: [
      "«Ha muerto» se entiende; «se ha ido» puede ___.|confundir|curar|alegrar",
      "La comisión de The Lancet quería devolver la muerte a las familias y las ___.|comunidades|aseguradoras|farmacias",
      "Los futuros docentes con más ansiedad ante la muerte tenían peor ___ hacia trabajarla en clase.|actitud|memoria|letra",
      "Hablar de la muerte no es ___.|obligatorio|posible|útil",
      "Decir el nombre de quien murió, meses después, casi siempre se ___.|agradece|rechaza|olvida"
    ],
    tf: [
      "Una sociedad sana obliga a expresar la pena en público.|F|Sería tan incómoda como una que lo prohíbe.",
      "Una película puede servir para empezar a hablar del final de la vida.|V",
      "Nombrar al fallecido meses después suele hacer daño.|F|Rara vez lo hace; casi siempre se agradece.",
      "En algunas culturas la pena se vive con discreción sin que sea un problema.|V"
    ],
    q: [
      "¿Qué frase entiende mejor un niño?|«El abuelo ha muerto»|«El abuelo nos ha dejado»|«El abuelo está descansando»|Las otras dos pueden hacerle pensar que volverá o que duerme.",
      "Un compañero prefiere no hablar de su pérdida. ¿Qué haces?|Respetarlo y seguir cerca|Insistir hasta que se abra|Avisar de que reprime su duelo|Se ofrece la conversación, no se impone.",
      "¿Cuál es un buen momento para hablar de deseos al final de la vida?|Antes de que urja|Solo en la UCI|Después del funeral|Con calma se decide mejor y la familia llega más preparada.",
      "¿Qué defendía el informe de The Lancet de 2022?|Devolver la muerte a la vida diaria|Trasladar todas las muertes al hospital|Dejar de hablar de ella a los niños|Pedía implicar a familias y comunidades, no solo a los hospitales."
    ],
    inc: [
      "Maneras de volver a hablar de la muerte|Exigir a todos que cuenten su pena|Usar palabras claras|Hablar de los deseos de cada uno|Hablar no es obligatorio; se trata de que haya quien escuche."
    ],
    seq: [],
    cls: [
      "¿Aclara o confunde a un niño?|Aclara: ha muerto; su cuerpo ya no funciona|Confunde: se ha ido de viaje; está descansando"
    ] }
] },
{ n: 2, t: "Para qué sirve lo que duele", cap: 1, pir: "media", mods: [
  { t: "Cada emoción trae un mensaje",
    tip: "Las emociones desagradables molestan, pero informan y preparan para actuar, como el dolor físico avisa del fuego. Cada una tiene una valoración, unos cambios en el cuerpo y una tendencia a hacer algo. En el duelo aparecen varias a la vez y cambian deprisa, y eso no es contradictorio.",
    v: [
      "Emoción desagradable=Emoción que molesta y a la vez informa",
      "Valoración=Parte de la emoción que interpreta lo ocurrido: «he perdido algo»",
      "Cambios en el cuerpo=Nudo en la garganta o cansancio que acompañan a la emoción",
      "Tendencia a actuar=Lo que una emoción empuja a hacer: retirarse, buscar, protestar",
      "Emoción negativa=Etiqueta que aquí se evita porque suena a emoción mala",
      "Mezcla de emociones=Llorar por la mañana y sentir alivio por la noche; no es contradictorio",
      "Función de la tristeza=Avisar de que falta alguien que importaba",
      "Dolor físico=Comparación útil: molesta y avisa de un peligro"
    ],
    g: [
      "La tristeza avisa de que ___ alguien que importaba.|falta|llega|miente",
      "«He perdido algo que quería» es la parte de ___ de una emoción.|valoración|descanso|memoria",
      "El nudo en la garganta pertenece a los cambios en el ___.|cuerpo|entorno|calendario",
      "Estas emociones preparan para ___.|actuar|olvidar|dormir",
      "En el duelo las emociones cambian ___.|deprisa|nunca|por turnos"
    ],
    tf: [
      "Una emoción desagradable es siempre dañina.|F|Molesta, pero aporta información útil.",
      "Una emoción incluye una tendencia a actuar.|V",
      "Sentir rabia y alivio el mismo día indica un trastorno.|F|En el duelo conviven emociones muy distintas.",
      "El dolor puede bajar y a la vez estar haciendo un trabajo.|V"
    ],
    q: [
      "«Quiero dejar de sentir esto», pide un paciente. ¿Qué respuesta es más honesta?|Puede bajar, y también cumple una función|Desaparecerá en tres semanas si se esfuerza|Hay que evitarlo desde hoy para que se marche|Reconoce la petición y explica para qué sirve la emoción.",
      "«Estoy enfadada con todo el mundo» tras una muerte sin culpables. ¿Qué puede haber detrás?|Una injusticia sin responsable|Falta de cariño hacia la persona|Un problema de memoria|La rabia puede valorar como injusto algo que nadie ha causado.",
      "¿Cuál es una tendencia a actuar?|Ganas de retirarse|Nudo en la garganta|Pensar «lo he perdido»|La segunda es un cambio corporal y la tercera, una valoración.",
      "¿Por qué se prefiere «desagradable» a «negativa»?|No sugiere que sea mala|Es un término más antiguo|Lo exige el DSM-5-TR|Se reconoce que molesta sin decir que sobre."
    ],
    inc: [
      "Partes de una emoción|Un diagnóstico clínico|Una valoración de lo ocurrido|Una tendencia a actuar|Las tres partes son valoración, cuerpo y tendencia."
    ],
    seq: [],
    cls: [
      "¿Qué parte de la emoción es?|Valoración: «es injusto»; «me falta alguien»|Cuerpo: opresión en el pecho; cansancio|Acción: ganas de gritar; buscar su ropa"
    ] },
  { t: "Tristeza, rabia, miedo y alivio",
    tip: "La tristeza frena y pide ayuda; la rabia señala una injusticia; el miedo avisa de un peligro; la culpa repasa lo hecho. El alivio tras una enfermedad larga es frecuente y no significa alegrarse de la muerte. El anhelo, la necesidad de recuperar a la persona, es lo más propio del duelo.",
    v: [
      "Tristeza=Frena, vuelve la atención hacia dentro y hace visible que se necesita ayuda",
      "Rabia=Señala una injusticia o un límite roto",
      "Miedo=Avisa de que la muerte puede alcanzar a otros o a uno mismo",
      "Culpa=Repasa lo que se hizo y lo que se dejó de hacer",
      "Alivio=Aparece al terminar un sufrimiento largo o una relación difícil",
      "Anhelo=Necesidad intensa de tener otra vez a la persona",
      "Rabia contra el muerto=Reacción corriente que avergüenza y alivia poder decir",
      "Comprobar que respiran=Conducta nocturna ligada al miedo a otra pérdida"
    ],
    g: [
      "La emoción más propia del duelo es el ___.|anhelo|asco|orgullo",
      "Las lágrimas suelen ___ a los demás.|acercar|engañar|asustar",
      "El alivio es quizá la emoción que más se ___.|calla|presume|premia",
      "La rabia puede dirigirse incluso contra la persona ___.|muerta|desconocida|imaginaria",
      "La culpa repasa lo que se hizo y lo que ___.|no|sobra|cuesta"
    ],
    tf: [
      "Sentir alivio equivale a alegrarse de la muerte.|F|Se alivia el fin de un sufrimiento, no la pérdida.",
      "El anhelo ayuda a distinguir el duelo de una depresión.|V",
      "Enfadarse con quien ha muerto es señal de que no se le quería.|F|Es una reacción corriente y compatible con el cariño.",
      "La tristeza puede ser útil porque obliga a parar.|V"
    ],
    q: [
      "Andrés cuidó siete años a su madre y se siente «un monstruo» por haber dormido bien. ¿Qué le ayuda?|Saber que el alivio es frecuente|Oír que debería haber llorado más|Recordarle que fue egoísta|Estaba agotado y la quería: las dos cosas son ciertas.",
      "Tras morir su hermano, Eva se levanta tres veces por noche para mirar a su hija. ¿Qué emoción actúa?|El miedo|La rabia|El alivio|Comprueba que no va a perder a nadie más.",
      "«¿Cómo se te ocurre dejarme con esto?», dice una viuda a la foto. ¿Qué expresa?|Rabia hacia quien murió|Una alucinación|Falta de duelo|Es frecuente y suele aliviar poder decirlo.",
      "¿Cómo conviene usar la tabla de mensajes de las emociones?|Como hipótesis para preguntar|Como un diccionario fijo|Como prueba diagnóstica|Cada persona puede sentir la misma emoción por motivos distintos."
    ],
    inc: [
      "Sobre el alivio tras una muerte|Demuestra que no había amor|Aparece tras enfermedades largas|Suele ocultarse|El alivio no mide el cariño."
    ],
    seq: [],
    cls: [] },
  { t: "Evitar, rumiar o aceptar",
    tip: "Evitar descansa a ratos y estorba si ocupa meses. Rumiar da vueltas sin llegar a nada y predijo más depresión a los seis meses. Aceptar es notar la emoción sin juzgarla, no conformarse con lo ocurrido. Una pista: al cabo de diez minutos, ¿hay algo nuevo o solo más cansancio?",
    v: [
      "Evitar=No entrar en su habitación, no ver fotos, llenar la agenda",
      "Rumiar=Dar vueltas a las mismas preguntas sin llegar a nada",
      "Aceptar una emoción=Notarla sin pelear ni juzgarse",
      "Pensar=Llegar a una idea, a un llanto que descansa o a una llamada",
      "Resignarse=Conformarse con los hechos; no es lo mismo que aceptar lo que se siente",
      "Evitación útil=Descanso breve y elegido del dolor",
      "Evitación persistente=La que dura meses e impide comprobar que el recuerdo se soporta",
      "Regla de los diez minutos=Pista para distinguir pensar de rumiar"
    ],
    g: [
      "Rumiar al mes de la muerte predijo más ___ a los seis meses.|depresión|energía|apoyo",
      "Ford et al. vieron beneficios en aceptar las propias ___.|emociones|deudas|derrotas",
      "Evitar a ratos puede ser un ___ necesario.|descanso|castigo|diagnóstico",
      "El problema empieza cuando la persona ya no puede ___.|elegir|dormir|hablar",
      "La evitación y la ___ se asocian a más dificultades en el duelo.|rumiación|risa|lectura"
    ],
    tf: [
      "Rumiar es una forma eficaz de elaborar la pérdida.|F|Parece trabajo, pero devuelve siempre al mismo punto.",
      "Se puede aceptar la rabia y creer que lo ocurrido fue injusto.|V",
      "Quien hoy no quiere abrir la caja de fotos está haciendo un duelo patológico.|F|Elegir un descanso es distinto de no poder mirar nunca.",
      "La evitación y la rumiación son buenos objetivos para la terapia.|V"
    ],
    q: [
      "«¿Por qué no fui antes?», repite Omar cada noche sin llegar a nada. ¿Qué hace?|Rumiar|Aceptar|Oscilar|Da vueltas a lo mismo y termina más cansado.",
      "¿Qué beneficiaba en el estudio de Ford et al. (2018)?|Aceptar lo que se siente|Aceptar situaciones injustas|Aceptar los consejos ajenos|El efecto era por la emoción, no por la situación.",
      "¿Cuándo preocupa más evitar las fotos?|Si dura meses y no puede elegir|Si ocurre una tarde de cansancio|Si lo decide para dormir mejor hoy|El criterio es la libertad de acercarse cuando quiera.",
      "¿Qué señal indica que se está pensando y no rumiando?|Aparece algo nuevo|Se tarda más tiempo|Se siente más culpa|Una idea, un llanto que descansa o una llamada."
    ],
    inc: [
      "Sobre la aceptación emocional|Es resignarse a que nada cambie|Implica no juzgarse|Se asoció a mejor salud psicológica|Aceptar lo que se siente no obliga a dar por bueno lo ocurrido."
    ],
    seq: [],
    cls: [
      "¿Evitar, rumiar o aceptar?|Evitar: cambiar de calle; llenar la agenda|Rumiar: «¿por qué a mí?» cada noche; repasar lo mismo|Aceptar: «hoy estoy triste»; notar la rabia sin juzgarse"
    ] },
  { t: "Reír en un funeral",
    tip: "La risa genuina al hablar de la pareja muerta se asoció a menos ira y mejores relaciones. En el duelo complicado costaba tanto mostrar la emoción como contenerla: falla la flexibilidad. Y quienes sufrían poco al principio seguían bien cuatro años después, así que no llorar no anuncia un estallido.",
    v: [
      "Risa genuina=La que implica también los ojos; se asoció a menos ira",
      "Risa fingida=La que no se asociaba a ningún beneficio",
      "Keltner y Bonanno (1997)=Estudio de la risa en personas viudas que hablaban de su pareja",
      "Flexibilidad expresiva=Poder mostrar o contener la emoción según convenga",
      "Gupta y Bonanno (2011)=Estudio que halló menos flexibilidad en el duelo complicado",
      "Boerner et al. (2005)=Seguimiento de cuatro años a viudos mayores",
      "Duelo que estalla años después=Existe en relatos clínicos, pero no es lo habitual",
      "Poco malestar inicial=Reacción que suele ir seguida de una buena evolución"
    ],
    g: [
      "Lo sano no es expresar siempre, sino tener ___.|flexibilidad|prisa|silencio",
      "En el duelo complicado costaba mostrar y también ___ la emoción.|contener|medir|comprar",
      "Reír en un velatorio no significa no ___.|querer|dormir|comer",
      "Los viudos con poco malestar inicial seguían ___ cuatro años después.|bien|igual de tristes|enfermos",
      "La risa asociada a beneficios era la ___.|genuina|fingida|nerviosa"
    ],
    tf: [
      "Quien no llora pagará su duelo más tarde.|F|Quienes sufrían poco al principio solían seguir bien años después.",
      "Poder llorar con una amiga y dar clase después es un ejemplo de flexibilidad.|V",
      "El estudio de la risa demuestra que reír cura el duelo.|F|Halló una asociación; no prueba que reír sea la causa.",
      "La pregunta «¿hay algún rato en que descansas?» se olvida a menudo.|V"
    ],
    q: [
      "Un familiar dice: «No ha llorado, se lo está guardando». ¿Qué respondes?|Hay muchas maneras de estar de duelo|Hay que provocarle el llanto cuanto antes|Tendrá una crisis dentro de unos años|Conviene preguntar cómo está, no presionarle.",
      "¿Qué fallaba en las personas con duelo complicado (Gupta y Bonanno, 2011)?|Mostrar y contener|Solo mostrar|Solo contener|Hacían peor las dos cosas.",
      "Varios se ríen con una anécdota en el funeral. ¿Cómo entenderlo?|Como algo compatible con la pena|Como una falta de respeto al muerto|Como negación de la muerte|La risa genuina se asociaba a mejores relaciones.",
      "¿Qué pregunta explora la flexibilidad?|¿Puedes elegir cuándo acercarte?|¿Cuántas veces lloras al día?|¿En qué etapa estás ahora?|Interesa la libertad para acercarse y alejarse del dolor."
    ],
    inc: [
      "Sobre la expresión emocional|Cuanto más se exprese, mejor siempre|La flexibilidad es importante|Contenerse a ratos puede ser sano|Lo que falla en el duelo complicado es poder hacer las dos cosas."
    ],
    seq: [],
    cls: [] }
] },
{ n: 3, t: "Qué es el duelo y qué no lo es", cap: 1, pir: "alta", mods: [
  { t: "Una reacción, muchas capas",
    tip: "Pérdida es el hecho; duelo, la reacción de la persona; luto, su expresión social. El duelo se nota en las emociones, el pensamiento, la conducta, el cuerpo y las relaciones. Oír o sentir a quien murió es frecuente, suele consolar y no indica psicosis por sí solo.",
    v: [
      "Pérdida=El hecho: alguien ha muerto",
      "Duelo=Reacción personal ante una pérdida importante",
      "Luto=Expresión social y cultural: ropa, ritos, días de respeto",
      "Sensación de presencia=Oír, oler o sentir a quien murió; frecuente en el duelo",
      "Búsqueda=Marcar su número o mirar la puerta a la hora en que volvía",
      "Cinco capas=Emoción, pensamiento, conducta, cuerpo y relaciones",
      "Duelo en sentido amplio=El que se usa para un divorcio o una migración",
      "Roces en casa=Ejemplo de la capa de las relaciones"
    ],
    g: [
      "La ropa negra forma parte del ___.|luto|trauma|anhelo",
      "La pérdida es el ___; el duelo, la reacción.|hecho|rito|plazo",
      "Oler su colonia en el pasillo suele ser más ___ que inquietante.|consolador|dañino|raro",
      "La cabeza sabe que ha muerto; las ___ tardan más en enterarse.|costumbres|leyes|vecinas",
      "Este temario se centra en la ___ de una persona querida.|muerte|boda|mudanza"
    ],
    tf: [
      "Oír las llaves del marido muerto indica psicosis.|F|Es una experiencia frecuente; por sí sola no lo indica.",
      "Casi todos los estudios sobre duelo tratan de la muerte de alguien.|V",
      "Duelo y luto significan exactamente lo mismo.|F|El duelo es la reacción personal y el luto, su parte social.",
      "El duelo también se nota en el cuerpo.|V"
    ],
    q: [
      "Desde que murió su hija, Rosa marca su número sin pensar. ¿Qué es?|Búsqueda|Psicosis|Luto|Las costumbres tardan en aprender que la persona no está.",
      "¿Qué ejemplo pertenece al luto?|Ponerse un brazalete negro|Echar de menos al despertar|Tener un nudo en la garganta|El luto es la parte social y visible.",
      "Un viudo cuenta avergonzado que oyó toser a su mujer. ¿Qué haces primero?|Decirle que es frecuente|Derivarlo por psicosis|Pedirle que no lo cuente|Se normaliza y se explora el resto de cómo está.",
      "«Me cuesta creer que haya pasado» pertenece a la capa de…|pensamiento|relaciones|conducta|La incredulidad es una idea, no una acción."
    ],
    inc: [
      "Sobre el duelo, el luto y la pérdida|El luto es una reacción del cerebro|La pérdida es el hecho|El duelo es la reacción personal|El luto es la expresión social y cultural."
    ],
    seq: [],
    cls: [
      "¿En qué capa se nota?|Cuerpo: cansancio; mal sueño|Pensamiento: repasar el final; incredulidad|Conducta: evitar sitios; guardar objetos"
    ] },
  { t: "El cuerpo también está de duelo",
    tip: "Enviudar se asocia a más mortalidad, sobre todo en los seis primeros meses (1,41) y en los hombres. El riesgo de infarto en las 24 horas siguientes a una muerte importante era 21 veces mayor, pero el riesgo absoluto es pequeño. En la práctica: comer, dormir, seguir con la medicación y no descuidar un dolor en el pecho.",
    v: [
      "Lindemann (1944)=Describió oleadas de malestar físico en personas en duelo",
      "Efecto de la viudez=Aumento de la mortalidad tras perder a la pareja",
      "1,41=Riesgo relativo de morir en los seis primeros meses de viudez",
      "Moon et al. (2011)=Metaanálisis sobre viudez y mortalidad",
      "Riesgo relativo=Cuántas veces más frecuente es algo en un grupo que en otro",
      "Riesgo absoluto=Probabilidad real de que algo ocurra",
      "Mostofsky et al. (2012)=Estudio del infarto tras la muerte de una persona importante",
      "Cuidar lo básico=Comida, sueño, medicación y citas médicas"
    ],
    g: [
      "El exceso de mortalidad es mayor en los ___ primeros meses.|seis|veinte|cuarenta",
      "En las mujeres, el conjunto no alcanzó ___ estadística.|significación|frecuencia|velocidad",
      "Un riesgo relativo grande puede ir con un riesgo ___ pequeño.|absoluto|legal|moral",
      "Lindemann describió opresión en la ___.|garganta|rodilla|espalda",
      "Un dolor en el ___ de una persona mayor no se despacha con «son los nervios».|pecho|dedo|codo"
    ],
    tf: [
      "Un riesgo 21 veces mayor significa que casi todos sufrirán un infarto.|F|El riesgo de partida es mínimo y el absoluto sigue siendo pequeño.",
      "El efecto de la viudez es mayor en los hombres.|V",
      "Tras seis meses, el riesgo relativo de morir sube todavía más.|F|Baja: de 1,41 a 1,14.",
      "Quien tiene riesgo cardíaco alto necesita más atención tras una muerte cercana.|V"
    ],
    q: [
      "Una viuda de 78 años con cardiopatía nota presión en el pecho. ¿Qué procede?|Valoración médica|Esperar a que pase el duelo|Un ejercicio de relajación|En los días siguientes a una muerte sube el riesgo de infarto.",
      "¿Qué dato evita alarmar con el «21 veces más»?|El riesgo absoluto|La edad media|El número de hospitales|Un infarto de más en una semana por cada 1.394 personas de riesgo bajo.",
      "¿Cuándo es mayor el exceso de mortalidad al enviudar?|En el primer medio año|A partir de los tres años|Justo antes de la muerte|El riesgo relativo fue de 1,41 en ese periodo.",
      "¿Qué consejo sale de estos estudios?|Mantener la medicación|Evitar hablar del muerto|Guardar reposo un año|Cuidar lo básico y no dejar las citas médicas."
    ],
    inc: [
      "Sobre viudez y salud|La causa está ya aclarada del todo|Hay más riesgo al principio|Influyen los cambios de hábitos|Se mezclan estrés, hábitos, cuidados y factores previos de la pareja."
    ],
    seq: [],
    cls: [] },
  { t: "Ni enfermedad, ni depresión, ni olvido",
    tip: "El duelo no es una enfermedad, ni una depresión, ni un problema que se resuelva, ni olvidar. Shear distingue el duelo agudo, que lo ocupa todo, del integrado, en que la pérdida sigue y la vida recupera interés. Una oleada en un aniversario no es una recaída.",
    v: [
      "Duelo agudo=Periodo en que el dolor ocupa casi todo el espacio",
      "Duelo integrado=La pérdida sigue ahí y la vida recupera interés",
      "Reacción de aniversario=Oleada de pena en una fecha señalada",
      "«Superar»=Palabra que sugiere dejar atrás; muchos prefieren «vivir con ello»",
      "Dolor como prueba de amor=Idea de que dejar de sufrir es traicionar",
      "58,4 %=Personas con riesgo bajo en la encuesta australiana de 2015",
      "6,4 %=Personas con riesgo alto en la misma encuesta",
      "Autoestima en el duelo=Suele aguantar, a diferencia de lo que pasa en la depresión"
    ],
    g: [
      "En el duelo integrado la vida recupera ___.|interés|silencio|velocidad",
      "El duelo no avanza en línea ___.|recta|curva|doble",
      "Una oleada en su cumpleaños no indica una ___.|recaída|fecha|familia",
      "Si el duelo coincide con una depresión, hay que ___ la depresión.|tratar|ignorar|esperar",
      "En el duelo, el dolor suele llegar en ___.|oleadas|bloques|silencio"
    ],
    tf: [
      "El duelo es una enfermedad que siempre requiere tratamiento.|F|Es una reacción esperable que casi siempre se suaviza sin él.",
      "Algunas personas se aferran al dolor por miedo a olvidar.|V",
      "Integrar la pérdida significa no volver a sentir pena.|F|La pena vuelve a veces; cambia el lugar que ocupa.",
      "Duelo y depresión pueden coincidir.|V"
    ],
    q: [
      "«Si dejo de sufrir, lo traiciono», dice una madre. ¿Qué pregunta ayuda?|¿Qué querrías conservar de él?|¿Por qué no lo olvidas ya?|¿Cuántos meses han pasado?|Separa el vínculo del dolor sin discutirle el amor.",
      "Tres años después, una canción hace llorar a Iván toda la tarde. Lleva una vida plena. ¿Qué es?|Una oleada esperable|Una recaída depresiva|Un duelo prolongado|Un recordatorio puede traer pena intensa sin que haya retroceso.",
      "¿Qué describe mejor el duelo integrado?|Pena a veces y vida con interés|Ausencia total de pena|Dolor que ocupa todo el día|La pérdida tiene un lugar y no gobierna.",
      "¿Qué indicaba la encuesta australiana de Aoun et al. (2015)?|Mayoría de riesgo bajo|Mayoría de riesgo alto|Que todos necesitan terapia|El 58,4 % tenía riesgo bajo y el 6,4 %, alto."
    ],
    inc: [
      "Lo que el duelo no es|Una reacción esperable|Una enfermedad|Un olvido|Justamente es una reacción esperable; no es enfermedad ni olvido."
    ],
    seq: [],
    cls: [] },
  { t: "Por qué conviene conocerlo",
    tip: "Conocer el duelo corriente sirve para tranquilizar con fundamento, no estorbar y detectar a quien se atasca. Ofrecer terapia a todos tiene poco efecto. Tras escuchar, informar y revisar riesgos, lo que convierte la tranquilidad en seguimiento es dar otra cita.",
    v: [
      "Tranquilizar con fundamento=Decir que algo es frecuente después de haber escuchado",
      "No estorbar=Evitar tratar lo que iba bien",
      "Detectar=Ver a la minoría que queda atrapada",
      "Otra cita=Gesto que convierte la tranquilidad en seguimiento",
      "Currier et al. (2008)=Revisión: dar terapia a todos los dolientes aporta poco",
      "Mensaje oculto de sobretratar=«No eres capaz de hacerlo por tu cuenta»",
      "Revisión de riesgos=Sueño, comida, medicación e ideas de suicidio",
      "El tiempo solo=No lo cura todo: a una minoría no le basta"
    ],
    g: [
      "Ofrecer terapia a toda persona en duelo tiene ___ efecto.|poco|enorme|doble",
      "«Es frecuente» calma cuando quien lo dice ha ___ antes.|escuchado|cobrado|firmado",
      "Para ver a quien se atasca hay que conocer el duelo ___.|corriente|antiguo|ajeno",
      "Encontrar ___ predecía el duelo mejor que el tiempo transcurrido.|sentido|trabajo|pareja",
      "Parte de los errores consiste en tratar lo que iba ___.|bien|mal|tarde"
    ],
    tf: [
      "A las cinco semanas de enviudar, dormir mal obliga a una terapia especializada.|F|Es esperable; se informa, se revisan riesgos y se cita de nuevo.",
      "Tranquilizar sin haber escuchado suele funcionar peor.|V",
      "El tiempo, por sí mismo, cura todos los duelos.|F|Suele bajar la intensidad, pero a una minoría no le basta.",
      "Preguntar por ideas de suicidio forma parte de una primera valoración.|V"
    ],
    q: [
      "Luis, a las cinco semanas, oye a su mujer, trabaja y ríe con su nieto. ¿Qué le ofreces?|Información y otra cita|Un ansiolítico para meses|Terapia especializada ya|Su reacción es esperable y el seguimiento detecta si se atasca.",
      "¿Qué riesgo tiene ofrecer terapia a todos?|Transmitir que no pueden solos|Que olviden a la persona|Que se acorte el duelo|Además, los estudios encuentran poco beneficio.",
      "¿Para qué sirve conocer el duelo corriente?|Para ver quién se sale de él|Para poner un plazo igual a todos|Para evitar preguntas difíciles|La minoría que se atasca destaca sobre ese fondo.",
      "¿Qué halló Holland y Neimeyer (2010) en jóvenes?|Pesaba más el sentido|Pesaba más el tiempo|Pesaba más la edad|Haber dado sentido a la pérdida predecía mejor el duelo."
    ],
    inc: [
      "En la primera consulta por un duelo reciente conviene|Prometer que pasará en tres meses|Escuchar antes de informar|Revisar sueño y comida|Nadie puede prometer un plazo."
    ],
    seq: [
      "Ordena una primera consulta con Luis|Escuchar su historia>Explicar que lo que cuenta es frecuente>Revisar sueño, comida y seguridad>Dar otra cita"
    ],
    cls: [] }
] },
{ n: 4, t: "Las etapas: historia de una idea famosa", cap: 2, pir: "alta", mods: [
  { t: "De Freud a Bowlby",
    tip: "Freud: en el duelo se empobrece el mundo; en la melancolía, el yo. Lindemann describió el duelo agudo. Bowlby aportó el apego y, con Parkes, cuatro fases: embotamiento, anhelo y búsqueda, desorganización y reorganización. Ellos mismos avisaron de que se solapan y se repiten.",
    v: [
      "Freud (1917)=Autor de Duelo y melancolía",
      "Duelo según Freud=Queda pobre y vacío el mundo",
      "Melancolía según Freud=Queda pobre y vacío el yo",
      "Lindemann=Psiquiatra de Boston que estudió a familiares del incendio del Cocoanut Grove",
      "Bowlby=Autor que explicó el duelo desde el apego",
      "Embotamiento=Primera fase: aturdimiento e irrealidad",
      "Anhelo y búsqueda=Segunda fase: se espera que vuelva",
      "Reorganización=Última fase: se retoma la vida con otra forma"
    ],
    g: [
      "Para Bowlby, duele porque el ___ sigue activo.|vínculo|cuerpo|recuerdo",
      "La fase que sigue al anhelo es la ___.|desorganización|negociación|resiliencia",
      "Freud comparó el duelo con la ___.|melancolía|histeria|fobia",
      "Lindemann popularizó la idea de ___ de duelo.|trabajo|fiesta|premio",
      "Las fases de Bowlby y Parkes son ___.|cuatro|cinco|siete"
    ],
    tf: [
      "Freud mantuvo siempre que una pérdida puede sustituirse.|F|Tras morir su hija Sophie reconoció que no se sustituye.",
      "Bowlby y Parkes avisaron de que las fases se solapan.|V",
      "Las cuatro fases las propuso Lindemann.|F|Son de Bowlby y Parkes.",
      "Lindemann confiaba en que unas semanas de ayuda podían bastar.|V"
    ],
    q: [
      "«No valgo nada, no merezco que me quieran», dice un hombre tras una muerte. En términos de Freud, ¿a qué se acerca?|A la melancolía|Al duelo|Al embotamiento|Lo que queda empobrecido es el yo.",
      "Una mujer busca a su marido con la mirada entre la gente. ¿Qué fase es?|Anhelo y búsqueda|Reorganización|Embotamiento|Es la segunda fase de Bowlby y Parkes.",
      "¿Qué pieza nueva aportó Bowlby?|El apego|La libido|Las tareas|El vínculo sigue activo cuando la persona ya no está.",
      "¿Qué hizo Freud con su teoría tras perder a Sophie?|La matizó en una carta|La convirtió en cinco etapas|La aplicó sin cambios|Reconoció que una pérdida así no se sustituye."
    ],
    inc: [
      "Sobre las primeras teorías|Parkes describió cinco etapas|Freud escribió en 1917|Lindemann estudió el duelo agudo|Parkes y Bowlby hablaron de cuatro fases."
    ],
    seq: [
      "Ordena las fases de Bowlby y Parkes|Embotamiento>Anhelo y búsqueda>Desorganización y desesperanza>Reorganización"
    ],
    cls: [
      "¿De quién es la idea?|Freud: en la melancolía se empobrece el yo; retirar la energía de la persona perdida|Bowlby: el vínculo sigue activo; protesta y búsqueda|Lindemann: síntomas del duelo agudo; familiares de un incendio"
    ] },
  { t: "Kübler-Ross y las cinco etapas",
    tip: "Negación, ira, negociación, depresión y aceptación salieron de conversaciones con personas que iban a morir, no con dolientes. Faltan piezas como el anhelo y no hubo medidas ni seguimiento. El mayor daño llega cuando la descripción se vuelve norma: «ahora te toca la ira».",
    v: [
      "Kübler-Ross=Psiquiatra que escuchó a personas que iban a morir",
      "1969=Año de Sobre la muerte y los moribundos",
      "Negociación=Etapa que más se olvida, entre la ira y la depresión",
      "Aceptación=Quinta etapa del esquema",
      "Mérito de Kübler-Ross=Sentarse a escuchar a enfermos a los que no se decía la verdad",
      "Anhelo ausente=Elemento central del duelo que no está en las cinco etapas",
      "De descripción a norma=Error de exigir que alguien pase por cada etapa",
      "Entrevistas clínicas=Base de las cinco etapas, sin medidas ni seguimiento"
    ],
    g: [
      "Las cinco etapas nacieron de hablar con personas que iban a ___.|morir|emigrar|casarse",
      "La tercera etapa es la ___.|negociación|aceptación|negación",
      "En el esquema falta un elemento central: el ___.|anhelo|miedo|cansancio",
      "«Ahora te toca la ira» convierte una descripción en una ___.|norma|broma|cura",
      "Más tarde el esquema se aplicó a quien ___ a alguien.|pierde|cuida|contrata"
    ],
    tf: [
      "Kübler-Ross siguió a viudas durante dos años.|F|Conversó con personas con enfermedades terminales.",
      "No pasar por la ira es señal de un duelo mal hecho.|F|No hay un recorrido obligatorio.",
      "Saber que uno va a morir y perder a otro son experiencias distintas.|V",
      "El trabajo de Kübler-Ross tuvo un mérito real.|V"
    ],
    q: [
      "Lidia se preocupa porque «no ha tenido la fase de la ira». ¿Qué le dices?|Que no hay fases obligatorias|Que la ira llegará pronto|Que está reprimiendo la ira|Le dieron un mapa de otro sitio.",
      "¿Qué crítica es correcta?|No hubo medidas ni seguimiento|Se basó en demasiados datos|Solo estudió a niños|Las etapas salieron de entrevistas clínicas.",
      "¿Cuál es el orden clásico tras la negación?|Ira|Aceptación|Depresión|Siguen negociación, depresión y aceptación.",
      "¿Por qué aplicar las etapas al duelo es un salto?|Se estudió a quien moría|Se estudió a demasiada gente|Se estudió solo a viudos|Eran enfermos terminales, no familiares en duelo."
    ],
    inc: [
      "Sobre las cinco etapas|Incluyen el anhelo como núcleo|Terminan en la aceptación|Incluyen la negociación|El anhelo es justamente lo que falta."
    ],
    seq: [
      "Ordena las etapas de Kübler-Ross|Negación>Ira>Negociación>Depresión>Aceptación"
    ],
    cls: [] },
  { t: "Qué pasó al ponerlas a prueba",
    tip: "Maciejewski et al. siguieron a 233 personas. La aceptación fue lo más frecuente desde el primer mes y el anhelo dominó entre lo doloroso. El orden solo aparecía al reescalar las curvas. Stroebe, Schut y Boerner pidieron en 2017 dejar de usar las etapas: no detectan problemas y pueden dañar.",
    v: [
      "Maciejewski et al. (2007)=Seguimiento de 233 personas en duelo por muertes naturales",
      "Aceptación desde el inicio=Reacción más frecuente ya en el primer mes",
      "Anhelo dominante=Reacción dolorosa más intensa durante todo el estudio",
      "Reescalar las curvas=Mirar cuándo llega cada reacción a su máximo, aunque sea pequeño",
      "Holland y Neimeyer (2010)=Estudio con jóvenes: apoyo limitado a las etapas",
      "Stroebe, Schut y Boerner (2017)=Pidieron a los profesionales dejar de usar las etapas",
      "Reacciones posibles=Forma prudente de hablar de negación, ira o tristeza",
      "Mes 6=Momento en que la depresión alcanzó su punto más alto"
    ],
    g: [
      "La reacción más frecuente en todo el estudio fue la ___.|aceptación|ira|incredulidad",
      "Entre las reacciones dolorosas dominó el ___.|anhelo|alivio|asco",
      "Las etapas no ayudan a ___ a quien tiene problemas.|detectar|saludar|alojar",
      "Las reacciones pueden aparecer en cualquier ___.|orden|idioma|hospital",
      "Lo que mejor explicaba el estado de los jóvenes era el ___ de la pérdida.|sentido|precio|horario"
    ],
    tf: [
      "El estudio de Yale confirmó sin matices las cinco etapas.|F|El orden solo salía al reescalar y la aceptación dominó desde el principio.",
      "La incredulidad fue la reacción más alta del primer mes.|F|Lo fue la aceptación.",
      "Se puede hablar de ira o tristeza como reacciones posibles.|V",
      "En el estudio de 2007, las muertes eran naturales.|V"
    ],
    q: [
      "¿Qué sorprendió en los datos de 2007?|Aceptación alta desde el inicio|Ausencia total de anhelo|Ira como reacción principal|Se esperaba solo al final del recorrido.",
      "¿Por qué Stroebe et al. (2017) desaconsejan las etapas?|Pueden perjudicar a quien no las sigue|Son demasiado difíciles de memorizar|Solo sirven para niños pequeños|Tampoco ayudan a detectar problemas.",
      "¿Qué significa que la ira llegó a su máximo en el quinto mes?|Su punto alto, aunque fuera bajo|Que era la emoción dominante entonces|Que desapareció justo después|El pico indica cuándo, no cuánto.",
      "Una alumna quiere usar las etapas en un taller. ¿Cómo lo mejoraría?|Como reacciones posibles|Como calendario por meses|Como lista que completar|Pueden darse en cualquier orden, varias a la vez o nunca."
    ],
    inc: [
      "Resultados de Maciejewski et al. (2007)|El anhelo no apareció|La aceptación fue subiendo|Participaron 233 personas|El anhelo fue la reacción dolorosa dominante."
    ],
    seq: [
      "Ordena los máximos en el estudio de 2007|Incredulidad>Anhelo>Ira>Depresión"
    ],
    cls: [] },
  { t: "Trayectorias: no todos duelen igual",
    tip: "Bonanno preguntó cuántos caminos hay en vez de qué fases. Siguió a 205 personas entrevistadas antes de enviudar y halló cinco trayectorias. La resiliencia fue la más frecuente y el duelo crónico se asociaba a la dependencia previa. Eran matrimonios mayores: tras una muerte violenta el reparto puede cambiar.",
    v: [
      "Resiliencia=Malestar bajo y estable; el patrón más frecuente",
      "Duelo común=Sube tras la muerte y baja con los meses",
      "Duelo crónico=Sube y no baja; ligado a la dependencia",
      "Depresión crónica=Ya estaba antes de la muerte y continúa",
      "Mejoría=Mal antes de enviudar y mejor después",
      "205 personas=Muestra del estudio de Bonanno et al. de 2002",
      "Entrevistas previas=Ventaja poco común: se conocía cómo estaban antes de enviudar",
      "Límite del estudio=Matrimonios mayores y muertes en general esperables"
    ],
    g: [
      "El patrón más frecuente fue la ___.|resiliencia|mejoría|depresión",
      "El duelo crónico se asociaba a la ___ de la pareja.|dependencia|edad|altura",
      "Se entrevistó a los participantes años ___ de enviudar.|antes|después|en lugar",
      "La trayectoria de ___ puede seguir a un cuidado agotador.|mejoría|duelo crónico|embotamiento",
      "Bonanno buscó cuántos ___ distintos había.|caminos|plazos|diagnósticos"
    ],
    tf: [
      "Las personas resilientes no sufren nada.|F|Tienen días malos, pero siguen funcionando.",
      "La depresión crónica de este estudio ya existía antes de la muerte.|V",
      "El duelo común fue el patrón más habitual.|F|Lo fue la resiliencia.",
      "Tras la muerte violenta de un hijo el reparto podría ser distinto.|V"
    ],
    q: [
      "Ana estaba deprimida por un matrimonio difícil y mejora al enviudar. ¿Qué trayectoria es?|Mejoría|Resiliencia|Duelo crónico|Estaba mal antes y mejora después.",
      "¿Qué distingue el duelo crónico de la depresión crónica?|Cómo estaba antes de la muerte|La edad de la persona|El sexo de la pareja|La depresión crónica ya existía antes.",
      "¿Qué ventaja tenía este estudio?|Datos previos a la pérdida|Una muestra mundial|Un grupo que no enviudó nunca|Se pudo comparar el antes con los 6 y los 18 meses.",
      "«Mi cuñada es fuerte y yo no», dice alguien con duelo crónico. ¿Qué respondes?|La resiliencia no es una medalla|Debes esforzarte tanto como ella|Ella está negando la muerte|Un duelo crónico no significa menos fuerza."
    ],
    inc: [
      "Trayectorias de Bonanno et al. (2002)|La negociación|La resiliencia|El duelo crónico|La negociación es una etapa de Kübler-Ross."
    ],
    seq: [],
    cls: [
      "¿Qué trayectoria es?|Resiliencia: días malos y vida en marcha; malestar bajo y estable|Duelo crónico: sube y no baja; gran dependencia previa|Mejoría: estaba mal antes; descansa tras un cuidado agotador"
    ] }
] }
);

// SAIMAP Psicología · Duelo patológico · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Tareas, vaivén y significado", cap: 2, pir: "alta", mods: [
  { t: "Las cuatro tareas de Worden",
    tip: "Las fases se viven; las tareas se hacen. Worden propuso cuatro: aceptar la realidad, trabajar el dolor, adaptarse a un mundo sin la persona y encontrar una conexión duradera mientras se sigue viviendo. No son escalones. La cuarta cambió: antes pedía retirar la energía emocional.",
    v: [
      "J. William Worden=Autor de las cuatro tareas del duelo",
      "Aceptar la realidad=Primera tarea; la cabeza llega antes que el cuerpo",
      "Trabajar el dolor=Segunda tarea: dejarle sitio en dosis que se puedan llevar",
      "Adaptarse=Tercera tarea: vivir en un mundo sin la persona",
      "Conexión duradera=Cuarta tarea actual, mientras se sigue viviendo",
      "Retirar la energía emocional=Formulación antigua de la cuarta tarea",
      "Adaptación interna=Responder a «¿quién soy sin ella?»",
      "Adaptación externa=Hacer la declaración de la renta que antes hacía el otro"
    ],
    g: [
      "Las fases se viven y las tareas se ___.|hacen|sufren|heredan",
      "El manual de Worden se publicó por primera vez en ___.|1982|1917|2013",
      "La cuarta tarea es encontrar una ___ duradera.|conexión|pareja|explicación",
      "Las tareas no son ___.|escalones|útiles|humanas",
      "«¿Qué sentido tiene esto?» es una adaptación de ___.|creencias|horarios|vivienda"
    ],
    tf: [
      "La cuarta tarea actual pide soltar a la persona muerta.|F|Pide encontrar una conexión duradera con ella.",
      "Las cuatro tareas pueden trabajarse a la vez.|V",
      "Worden ve a la persona en duelo como alguien pasivo.|F|Las tareas le devuelven un papel activo.",
      "Aprender a llevar las cuentas de la casa es una adaptación externa.|V"
    ],
    q: [
      "Un viudo sigue poniendo dos cafés y habla de «cuando vuelva». ¿Qué tarea le cuesta?|Aceptar la realidad|Adaptarse a lo externo|Encontrar una conexión|Espera su vuelta: aún no ha integrado que ha muerto.",
      "¿Qué pregunta encaja con la idea de tareas?|¿Cuál te cuesta más ahora?|¿Cuál has aprobado ya?|¿En qué mes vas de las cuatro?|Las tareas orientan; no se puntúan ni llevan plazo.",
      "¿Qué muestra el cambio de la cuarta tarea?|Ya no se pide soltar|Se exige más rapidez|Se abandona el vínculo|Se pasó de retirar la energía a recolocarla.",
      "«¿Quién soy ahora que no soy su cuidadora?» Es una adaptación…|interna|externa|económica|Se refiere a la identidad."
    ],
    inc: [
      "Tareas de Worden|Negociar con la muerte|Trabajar el dolor|Adaptarse a un mundo sin la persona|La negociación es de Kübler-Ross."
    ],
    seq: [],
    cls: [
      "¿Qué tarea cuesta?|Aceptar: habla en presente; espera su vuelta|Trabajar el dolor: huye de todo recuerdo; cambia siempre de tema|Adaptarse: no asume papeles nuevos; no sabe quién es ahora"
    ] },
  { t: "Ir y venir entre la pérdida y la vida",
    tip: "Stroebe y Schut describieron un vaivén entre dos orientaciones: la pérdida (recordar, llorar) y la restauración (aprender, distraerse, otros papeles). Oscilar y dosificar es lo saludable. Preocupa que el movimiento se pare en uno de los lados durante meses. También explica choques de pareja.",
    v: [
      "Proceso dual=Modelo de ir y venir entre pérdida y restauración",
      "Orientación a la pérdida=Recordar, llorar, hablar de la muerte",
      "Orientación a la restauración=Aprender tareas, distraerse, asumir otros papeles",
      "Oscilación=Movimiento entre las dos orientaciones",
      "Dosificar=Afrontar el dolor por ratos y descansar de él",
      "Señal de alerta=Meses parado en un solo lado",
      "Stroebe y Schut (1999)=Autores del modelo",
      "Trabajo de duelo=Idea anterior: enfrentarse al dolor cuanto más, mejor"
    ],
    g: [
      "El vaivén entre las dos orientaciones se llama ___.|oscilación|negación|integración",
      "Distraerse pertenece a la orientación a la ___.|restauración|pérdida|patología",
      "Dosificar es afrontar el dolor por ___.|ratos|etapas|obligación",
      "Preocupa que la oscilación se ___.|pare|note|repita",
      "Los autores del proceso dual son Stroebe y ___.|Schut|Parkes|Doka"
    ],
    tf: [
      "Distraerse es siempre evitar el duelo.|F|El descanso forma parte del proceso.",
      "El modelo puede explicar por qué una pareja vive el duelo a destiempo.|V",
      "El proceso dual recomienda enfrentarse al dolor sin descanso.|F|Propone alternar y dosificar.",
      "Estar meses solo en la actividad, sin poder mirar atrás, es motivo de preocupación.|V"
    ],
    q: [
      "Marta llora ante una foto y una hora después reclama una factura. ¿Qué hace?|Oscilar|Negar la muerte|Rumiar|Pasa de la pérdida a la restauración, que es lo esperable.",
      "Él arregla la casa y ella mira fotos; se reprochan no sentir. ¿Qué les explicas?|Están en lados distintos|Uno de los dos no quería al hijo|Ella tiene un duelo crónico|El dibujo del proceso dual puede ahorrarles una pelea.",
      "¿Qué ejemplo es de orientación a la restauración?|Aprender a cocinar|Visitar la tumba|Releer sus cartas|Es un cambio que trae la pérdida.",
      "¿Qué indica mejor un problema?|Seis meses sin poder mirar una foto|Un domingo de cine con amigos|Una tarde entera de llanto|El movimiento se ha parado en un lado."
    ],
    inc: [
      "Sobre el proceso dual|Ordena el duelo en cinco etapas|Incluye ratos de descanso|Tiene dos orientaciones|No hay etapas, sino un ir y venir."
    ],
    seq: [],
    cls: [
      "¿Hacia dónde mira?|Pérdida: llorar con su ropa; hablar de la muerte|Restauración: aprender a conducir; apuntarse a un curso"
    ] },
  { t: "Seguir unido de otra manera",
    tip: "Mantener un vínculo con quien murió es normal: hablarle, conservar objetos, celebrar su cumpleaños. Los estudios no coinciden en si ayuda siempre. Importa cómo es y qué hace con la vida. En un estudio, un vínculo fuerte solo iba con más malestar si no se encontraba sentido a la pérdida.",
    v: [
      "Vínculo continuado=Relación interna que se mantiene con quien ha muerto",
      "Klass, Silverman y Nickman=Autores del libro de 1996 sobre vínculos continuados",
      "Objeto que consuela=Forma de vínculo que suele acompañar",
      "Habitación intacta=Forma de vínculo que conviene explorar si nadie puede entrar",
      "Promesa que impide vivir=Obedecer al muerto a costa de la propia vida",
      "Ofrenda de Día de Muertos=Ejemplo cultural de vínculo con fecha y sitio",
      "«¿Cómo te quedas después?»=Pregunta que ayuda a valorar el vínculo",
      "Neimeyer et al. (2006)=El vínculo iba con malestar si faltaba el sentido"
    ],
    g: [
      "Un vínculo continuado no indica ___ por sí mismo.|patología|cariño|recuerdo",
      "Antes de juzgar un vínculo conviene ___.|preguntar|prohibirlo|medirlo",
      "El libro sobre vínculos continuados es de ___.|1996|1969|2022",
      "No hay una fecha correcta para vaciar un ___.|armario|buzón|examen",
      "Los estudios sobre estos vínculos dan resultados ___.|distintos|idénticos|secretos"
    ],
    tf: [
      "Hablar con el marido muerto mientras se riega obliga a derivar a psiquiatría.|F|Puede convivir con una vida plena.",
      "Seguir el ejemplo de quien murió es una forma de vínculo.|V",
      "Los vínculos continuados ayudan siempre.|F|Depende de cómo sean y de qué hagan con la vida.",
      "Muchas personas se adaptan bien conservando el vínculo de otra forma.|V"
    ],
    q: [
      "Carmen habla con su marido al regar, trabaja y sale los jueves. ¿Qué haces?|Respetarlo|Pedirle que lo deje|Derivarla por psicosis|El vínculo convive con su vida.",
      "¿Cuál de estos vínculos conviene explorar?|Consultarle cada decisión|Guardar su reloj|Cocinar su receta|Esperar respuesta para todo puede limitar la vida.",
      "En Neimeyer et al. (2006), ¿cuándo iba el vínculo con más malestar?|Sin sentido para la pérdida|Con objetos en casa|Con apoyo familiar|El efecto dependía de haber encontrado sentido.",
      "¿Qué enseña la ofrenda mexicana?|El vínculo puede tener fecha y sitio|La muerte debe ocultarse a los niños|Recordar alarga siempre el dolor|Es una manera compartida de seguir unidos."
    ],
    inc: [
      "Sobre los vínculos continuados|Son una señal segura de patología|Pueden consolar|Cambian de forma con el tiempo|Son normales; cuenta el efecto sobre la vida."
    ],
    seq: [],
    cls: [
      "¿Suele acompañar o conviene explorar?|Acompaña: un objeto que consuela; seguir su ejemplo|Explorar: actuar como si viviera; una promesa que impide vivir"
    ] },
  { t: "Reconstruir el sentido",
    tip: "Una muerte rompe frases que se daban por hechas. Para Neimeyer, el duelo intenta reconstruir el significado: contar una vida en la que esa muerte tiene que caber. Encontrar explicación no es lo mismo que encontrar un beneficio, y el beneficio nunca se exige. «No tiene sentido» también es una respuesta.",
    v: [
      "Robert Neimeyer=Autor de la reconstrucción del significado",
      "Reconstruir el significado=Volver a contar la vida con la pérdida dentro",
      "Encontrar explicación=Poder entender de algún modo lo ocurrido",
      "Encontrar beneficio=Notar algo valioso después; puede surgir, no se exige",
      "«Todo pasa por algo»=Frase que impone el sentido de otra persona",
      "Relato familiar=Historia de la muerte que cada miembro puede contar distinto",
      "Historia entera=El antes, la muerte y el después",
      "«No tiene sentido»=Respuesta posible con la que también se puede vivir"
    ],
    g: [
      "Neimeyer ve el duelo como reconstrucción del ___.|significado|cerebro|horario",
      "Encontrar un beneficio puede surgir, pero no se ___.|exige|nota|cuenta",
      "Conviene contar el antes, la muerte y el ___.|después|culpable|precio",
      "«Los hijos entierran a los padres» es una ___ que la muerte puede romper.|creencia|ley|etapa",
      "«Háblame de ella» pregunta por la ___ y no solo por cómo murió.|persona|herencia|autopsia"
    ],
    tf: [
      "Decir «todo pasa por algo» respeta el sentido de quien sufre.|F|Ofrece el sentido de otro.",
      "Dos hermanos pueden contar la misma muerte de manera distinta.|V",
      "Quien no encuentra sentido a la muerte no puede vivir bien.|F|Algunas personas viven bien sin encontrarlo.",
      "Julián recordó cómo enseñó a nadar a su hijo: eso amplía la historia.|V"
    ],
    q: [
      "Durante meses, Julián solo cuenta el accidente. ¿Qué puede ayudar?|Preguntar cómo era su hijo|Pedirle que no hable de él|Explicarle que fue el destino|Recupera a la persona viva, no solo el final.",
      "Una paciente dice: «He aprendido a pedir ayuda». ¿Qué es?|Un beneficio hallado por ella|Una negación de la muerte|Una etapa de negociación|Surge de ella; nadie se lo ha exigido.",
      "«Luchó hasta el final», dice uno; «la obligaron», dice otra. ¿Qué haces?|Dar sitio a las dos versiones|Decidir cuál es la verdadera|Evitar el tema en familia|Las familias construyen su relato juntas y no siempre coinciden.",
      "¿Cuál de estas preguntas busca lo que continúa?|¿Qué haces tú que era suyo?|¿Quién tuvo la culpa de todo?|¿Cuándo dejarás de pensar en él?|Un valor, una receta o un gesto pueden seguir."
    ],
    inc: [
      "Sobre el significado en el duelo|El terapeuta debe aportar la explicación|El beneficio no se exige|La historia incluye el antes|El sentido lo construye quien ha perdido, no quien acompaña."
    ],
    seq: [],
    cls: [] }
] },
{ n: 6, t: "Muchas formas de perder", cap: 2, pir: "media", mods: [
  { t: "Antes de la muerte: duelo anticipado",
    tip: "El duelo anticipado empieza antes de la muerte y no ahorra el de después: quien más sufría antes solía estar peor más tarde. Lo que protege es estar preparado: información, asuntos resueltos, despedidas y saber a quién llamar. En las demencias la pérdida dura años, y cuidar al cuidador es prevenir.",
    v: [
      "Duelo anticipado=Reacción de pérdida antes de que llegue la muerte",
      "Preparar=Informar, resolver asuntos, despedirse, saber a quién llamar",
      "Idea del adelanto=Creer que llorar antes reduce lo que se llorará después",
      "Nielsen et al. (2016)=Revisión: más duelo antes, peor duelo después",
      "Demencia=Enfermedad en la que la pérdida se alarga durante años",
      "Crawley et al. (2023)=Revisión sobre el duelo de cuidadores en la demencia",
      "Cuidar de quien cuida=Forma de prevención antes de la muerte",
      "Pérdidas previas=Viajes, conversaciones y planes que se pierden en la enfermedad"
    ],
    g: [
      "El duelo anticipado no ___ el duelo posterior.|ahorra|permite|explica",
      "Lo que protege es estar ___.|preparado|ocupado|callado",
      "En la demencia la pérdida se alarga durante ___.|años|horas|días",
      "Preparar no consiste en empujar a la familia a ___ antes.|llorar|comer|firmar",
      "Decirse lo importante forma parte de la ___.|preparación|negación|patología"
    ],
    tf: [
      "Quien llora mucho antes de la muerte sufrirá menos después.|F|La revisión encontró lo contrario.",
      "Esperar la muerte es lo mismo que estar preparado.|F|Se puede esperar sin haber hablado ni resuelto nada.",
      "Los cuidadores con depresión previa suelen tener más dificultades después.|V",
      "Saber a quién llamar ayuda a estar preparado.|V"
    ],
    q: [
      "La familia de un enfermo terminal pregunta qué puede hacer. ¿Qué es más útil?|Hablar y resolver asuntos|Forzarse a llorar ya|No mencionar la muerte|La preparación se asocia a mejor evolución.",
      "¿Qué muestra un duelo muy intenso durante la enfermedad?|Más riesgo después|Un trabajo ya adelantado|Falta de cariño|Es uno de los predictores de un duelo peor.",
      "Pilar cuida a su marido con demencia desde hace seis años y está agotada. ¿Qué es prevenir?|Apoyarla ahora|Esperar a que enviude|Decirle que se acostumbre|Cuidar al cuidador actúa antes de la muerte.",
      "«Ya lo sabíamos, estaremos tranquilos.» ¿Qué matiz añades?|Saberlo no es estar preparado|Entonces no habrá duelo|Así el duelo durará la mitad|Ayudan la información y las despedidas."
    ],
    inc: [
      "Preparar a una familia incluye|Prohibir hablar de la muerte|Explicar lo que puede pasar|Facilitar despedidas|Callar deja a la familia sin recursos."
    ],
    seq: [],
    cls: [] },
  { t: "Pérdidas sin certeza: duelo ambiguo",
    tip: "Pauline Boss llamó ambigua a la pérdida que no se confirma ni se cierra. Hay dos formas: ausencia física con presencia psicológica (un desaparecido) y presencia física con ausencia psicológica (una demencia avanzada). No se pide un cierre; se ayuda a sostener dos ideas a la vez.",
    v: [
      "Pauline Boss=Psicóloga que definió la pérdida ambigua",
      "Pérdida ambigua=La que no se puede confirmar ni cerrar",
      "Ausencia física=Falta el cuerpo, pero la persona sigue en la mente: un desaparecido",
      "Ausencia psicológica=Está el cuerpo, pero la persona se ha ido yendo: una demencia",
      "Falta de rito=Lo que deja a los familiares sin un punto de partida",
      "Sostener dos ideas=«Puede que vuelva y puede que no; hoy ceno con mi hija»",
      "Lenferink et al. (2019)=Revisión de 15 estudios sobre desapariciones",
      "Exigir un cierre=Error frecuente con familiares de desaparecidos"
    ],
    g: [
      "La demencia avanzada es presencia física con ausencia ___.|psicológica|legal|económica",
      "El concepto de pérdida ambigua es de Pauline ___.|Boss|Doka|Shear",
      "Con estas pérdidas se evita pedir un ___.|cierre|recuerdo|café",
      "En una desaparición, llorar puede parecer ___.|rendirse|mentir|celebrar",
      "La revisión de 2019 reunió ___ estudios.|15|277|1.500"
    ],
    tf: [
      "Está demostrado que la desaparición es siempre la peor de las pérdidas.|F|Una revisión no halló más síntomas que tras una muerte confirmada.",
      "Un daño cerebral grave puede causar una pérdida ambigua.|V",
      "Lo mejor es convencer a la familia de que dé por muerto al desaparecido.|F|Ayuda más aprender a convivir con la duda.",
      "En estas pérdidas suele faltar el rito.|V"
    ],
    q: [
      "«Mi padre vive, pero ya no me conoce.» ¿Qué tipo de pérdida es?|Ambigua|Desautorizada|Retrasada|Está el cuerpo y falta la relación de antes.",
      "La hermana de un desaparecido no sabe si celebrar la Navidad. ¿Qué le ofreces?|Hacer sitio a las dos ideas|Pedirle que pase página|Aconsejarle que no cene con nadie|Puede esperar y a la vez vivir el día.",
      "¿Qué cautela tiene la revisión de Lenferink et al. (2019)?|Pocos estudios, en guerra o terrorismo|Solo incluyó a niños de ciudades|Estudió únicamente casos de demencia|Además eran muy distintos entre sí.",
      "¿Por qué cuesta empezar este duelo?|No hay un punto de partida|Hay demasiados ritos|La familia lo olvida pronto|Nada confirma que la pérdida sea definitiva."
    ],
    inc: [
      "Ejemplos de pérdida ambigua|Un entierro con toda la familia|Una persona desaparecida|Una demencia avanzada|En el entierro hay certeza y rito."
    ],
    seq: [],
    cls: [
      "¿Qué ausencia es?|Ausencia física: desaparecido en el mar; cuerpo sin recuperar|Ausencia psicológica: demencia avanzada; daño cerebral grave"
    ] },
  { t: "Pérdidas sin permiso: duelo desautorizado",
    tip: "Doka llamó desautorizado al duelo que los demás no reconocen. Puede no reconocerse la relación, la pérdida, a la persona o la manera de sentir. La mascota es un ejemplo: reacciones parecidas a otros duelos, con más culpa y menos apoyo. La primera ayuda es reconocer la pérdida.",
    v: [
      "Kenneth Doka=Autor que en 1989 describió el duelo desautorizado",
      "Duelo desautorizado=El que el entorno no reconoce",
      "Relación no reconocida=Amante, expareja, amigo íntimo o compañero de piso",
      "Pérdida no reconocida=Embarazo de pocas semanas o animal",
      "Persona no reconocida=Un niño o alguien con discapacidad intelectual",
      "Muerte que incomoda=Suicidio o sobredosis",
      "«Era solo un perro»=Frase que cierra la conversación donde hacía falta abrirla",
      "«Siento mucho tu pérdida»=Primera frase que necesita quien no fue reconocido"
    ],
    g: [
      "El duelo que nadie reconoce se llama ___.|desautorizado|anticipado|inhibido",
      "Tras la muerte de una mascota es frecuente la ___ por la eutanasia.|culpa|alegría|indiferencia",
      "Un amante puede quedarse sin sitio en el ___.|funeral|trabajo|médico",
      "La primera ayuda es ___ la pérdida.|reconocer|discutir|fechar",
      "El término es de Kenneth ___.|Doka|Boss|Freud"
    ],
    tf: [
      "La muerte de un animal no produce duelo.|F|Los estudios describen reacciones parecidas a las de otros duelos.",
      "A un niño se le puede negar el reconocimiento de su duelo.|V",
      "Solo los familiares directos pueden estar de duelo.|F|Una expareja o un amigo íntimo también.",
      "«No ha llorado nada» puede ser una forma de desautorizar.|V"
    ],
    q: [
      "Nuria se entera por una red social de que ha muerto Pablo, casado con otra. ¿Qué necesita oír primero?|«Siento mucho tu pérdida»|«Era una relación imposible»|«Ahora podrás rehacer tu vida»|Nadie ha reconocido su duelo.",
      "¿Cuál es un ejemplo de pérdida no reconocida?|Un aborto de pocas semanas|La muerte de un marido|La muerte de una madre|Muchos piensan que no hubo nada que llorar.",
      "A un adulto con discapacidad no se le cuenta que murió su madre. ¿Qué ocurre?|Se le niega el duelo|Se le protege del todo|Se evita que lo note|No se le reconoce como persona en duelo.",
      "¿Qué dificultad añade el duelo por una mascota?|Falta de apoyo|Exceso de ritos|Pleitos por herencia|También suele pesar la decisión de la eutanasia."
    ],
    inc: [
      "Situaciones de duelo desautorizado|Una viuda a la que todos dan el pésame|Una expareja en duelo|La muerte de un animal|En la primera hay reconocimiento."
    ],
    seq: [],
    cls: [
      "¿Qué es lo que no se reconoce?|La relación: una expareja; un amante|La pérdida: un embarazo breve; un gato|La persona: un niño; alguien con discapacidad intelectual"
    ] },
  { t: "Etiquetas antiguas y muertes que dejan huella",
    tip: "Ausente, retrasado, crónico, exagerado y enmascarado son etiquetas clásicas; las dos primeras tienen poco respaldo. Hoy se habla de trastorno de duelo prolongado. Varias pérdidas seguidas causan sobrecarga. Una muerte violenta añade horror al anhelo, y a veces hay que atender antes las imágenes.",
    v: [
      "Duelo ausente=Sin señales visibles de dolor; etiqueta con poco respaldo",
      "Duelo retrasado=La reacción llega mucho después",
      "Duelo crónico=Dura y no cambia",
      "Duelo exagerado=Desborda y se acompaña, por ejemplo, de depresión grave",
      "Duelo enmascarado=Síntomas que la persona no relaciona con la pérdida",
      "Sobrecarga de duelo=Varias pérdidas sin tiempo entre ellas",
      "Muerte traumática=Violenta o presenciada; suma síntomas postraumáticos",
      "Duelo patológico=Nombre antiguo que sigue en cursos y portadas"
    ],
    g: [
      "El duelo que se expresa como síntomas físicos sin relacionarlos es el ___.|enmascarado|crónico|anticipado",
      "Hoy el nombre clínico es trastorno de duelo ___.|prolongado|inhibido|exagerado",
      "Perder a tres personas en un año puede causar ___ de duelo.|sobrecarga|ausencia|exceso",
      "La muerte ___ predecía síntomas postraumáticos en viudos.|violenta|esperada|natural",
      "El duelo retrasado llega ___.|tarde|antes|siempre"
    ],
    tf: [
      "El duelo ausente es una categoría muy respaldada.|F|Quienes sufren poco al principio suelen seguir bien.",
      "En Kaltman y Bonanno, la muerte repentina bastaba para predecir trauma.|F|Lo predecía el carácter violento, no el repentino.",
      "Tras una muerte violenta se cruzan el anhelo y el horror.|V",
      "En la vejez es frecuente que se acumulen pérdidas.|V"
    ],
    q: [
      "Dolores sin causa médica desde que murió su hermano, y no los relaciona. ¿Etiqueta clásica?|Enmascarado|Retrasado|Anticipado|El malestar no se reconoce como duelo.",
      "Cada recuerdo de su hija lleva a Mar a la escena del accidente. ¿Qué puede ir primero?|Atender las imágenes|Repasar las etapas|Vaciar la habitación|El trauma bloquea el acceso a la persona.",
      "¿En qué se diferencian crónico y retrasado?|Uno no termina y otro llega tarde|Uno es físico y otro es mental|Uno es de niños y otro de mayores|Es una confusión típica de examen.",
      "¿Qué supuesto criticable tienen las etiquetas antiguas?|Saber cuánto hay que sufrir|Que el duelo es social|Que los niños sufren|Dan por hecho una cantidad y un momento correctos."
    ],
    inc: [
      "Sobre los nombres del duelo problemático|«Duelo ausente» es el diagnóstico actual|«Patológico» sigue en uso en cursos|Antes se habló de duelo complicado|El nombre diagnóstico es trastorno de duelo prolongado."
    ],
    seq: [],
    cls: [
      "¿Qué etiqueta clásica es?|Crónico: dura y no cambia; años igual que el primer mes|Retrasado: llega mucho después; estalla al cabo de años|Enmascarado: dolores sin relacionarlos; conductas que no conecta con la pérdida"
    ] }
] },
{ n: 7, t: "El trastorno de duelo prolongado", cap: 3, pir: "alta", mods: [
  { t: "Criterios y plazos",
    tip: "El trastorno de duelo prolongado gira en torno a un anhelo o una preocupación casi diarios. DSM-5-TR: 12 meses en adultos, 6 en menores y al menos 3 de 8 síntomas. CIE-11: más de 6 meses, sin número fijo. Además debe superar lo esperable en su cultura y causar deterioro o malestar importantes.",
    v: [
      "Trastorno de duelo prolongado=Nombre actual del duelo patológico o complicado",
      "Anhelo o preocupación=Núcleo del cuadro en los dos manuales",
      "12 meses=Plazo del DSM-5-TR en adultos",
      "6 meses=Plazo del DSM-5-TR en niños y adolescentes",
      "Más de 6 meses=Plazo de la CIE-11, sin distinguir edades",
      "Tres de ocho=Mínimo de síntomas que pide el DSM-5-TR",
      "Criterio cultural=La reacción supera lo esperable en su entorno",
      "Identidad rota=Sentir que una parte de uno mismo ha muerto"
    ],
    g: [
      "En el DSM-5-TR, el plazo en adultos es de ___ meses.|12|3|24",
      "En la CIE-11, el duelo debe durar más de ___ meses.|6|2|18",
      "El DSM-5-TR pide al menos ___ de ocho síntomas.|tres|uno|siete",
      "El núcleo es el ___ de la persona.|anhelo|olvido|miedo",
      "La reacción debe superar lo esperable en su ___.|cultura|edad|trabajo"
    ],
    tf: [
      "La CIE-11 exige tres síntomas de una lista de ocho.|F|Eso lo pide el DSM-5-TR; la CIE-11 no fija número.",
      "En un adolescente, el DSM-5-TR pide 6 meses desde la muerte.|V",
      "Cumplir el plazo basta para diagnosticar.|F|Hacen falta síntomas, deterioro y superar lo esperable.",
      "La incredulidad marcada es uno de los ocho síntomas.|V"
    ],
    q: [
      "Teresa, dos años después, evita el hospital, anhela a diario y dejó su club. ¿Con qué es compatible?|Duelo prolongado|Duelo agudo normal|Duelo anticipado|Hay anhelo diario, evitación y una vida detenida.",
      "Un hombre enviudó hace 8 meses y cumple el resto de criterios. ¿Qué manual permitiría el diagnóstico?|La CIE-11|El DSM-5-TR|Ninguno de los dos|Han pasado más de 6 meses, pero no los 12 del DSM-5-TR.",
      "¿Cuál es el núcleo del trastorno?|Anhelo casi diario|Ánimo bajo constante|Miedo a la repetición|Los otros dos orientan a depresión y trauma.",
      "¿Qué dato descartaría el trastorno en Teresa?|Que el plato fuera un rito de domingo|Que hubieran pasado veinticinco meses|Que llorase al hablar de su marido|Sin deterioro ni anhelo que interfiera no hay trastorno."
    ],
    inc: [
      "Síntomas de la lista del DSM-5-TR|Grandeza y gasto excesivo|Embotamiento emocional|Soledad intensa|La grandeza orienta a una manía."
    ],
    seq: [],
    cls: [
      "¿Qué manual lo dice?|DSM-5-TR: 12 meses en adultos; 3 de 8 síntomas|CIE-11: más de 6 meses a cualquier edad; sin número de síntomas"
    ] },
  { t: "Cuánta gente lo padece",
    tip: "La cifra depende de a quién se pregunta. Tras pérdidas no violentas, 9,8 %; tras muertes no naturales, 49 %; en muestras al azar, en torno al 5 %, y en voluntarios, 16 %. Influyen la muestra, el tipo de muerte, el tiempo y usar cuestionarios, que detectan casos probables y no diagnostican.",
    v: [
      "9,8 %=Duelo prolongado tras pérdidas no violentas (Lundorff et al., 2017)",
      "49 %=Proporción tras muertes no naturales (Djelantik et al., 2020)",
      "Muestra al azar=Da cifras más bajas, en torno al 5 %",
      "Muestra de voluntarios=Da cifras más altas, 16 %",
      "Caso probable=Lo que detecta un cuestionario, sin llegar a diagnóstico",
      "3,3 %=Dolientes alemanes con criterios del DSM-5-TR",
      "Margen amplio=Del 34 al 65 % en las muertes no naturales",
      "Sesgo de participación=Quien está peor responde más a estos estudios"
    ],
    g: [
      "Tras muertes no violentas, la cifra fue del ___ %.|9,8|49|90",
      "Las muestras de voluntarios dan cifras más ___.|altas|bajas|exactas",
      "Un cuestionario detecta casos ___, no diagnostica.|probables|curados|leves",
      "Tras muertes violentas la proporción es mucho ___.|mayor|menor|igual",
      "En Alemania, con la CIE-11, la cifra fue del ___ %.|4,2|42|16"
    ],
    tf: [
      "La mayoría de los dolientes desarrolla un duelo prolongado.|F|Tras muertes naturales se atasca una minoría.",
      "Dos estudios con cifras distintas pueden ser correctos los dos.|V",
      "La cifra del 49 % sirve para cualquier muerte.|F|Se refiere a muertes no naturales.",
      "Las muestras al azar se acercan más a la población.|V"
    ],
    q: [
      "Un titular dice: «La mitad de los viudos tiene duelo patológico». ¿Qué revisarías?|El tipo de muerte y la muestra|La edad del periodista que firma|El color del gráfico publicado|Ese valor se parece al de muertes no naturales.",
      "¿Por qué un anuncio en redes eleva la cifra?|Responde más quien está peor|Responden solo personas jóvenes|Nadie contesta a esas encuestas|Es un sesgo de participación.",
      "¿Cómo explicarlo a una familia tras una muerte natural?|Se atasca una minoría|Les pasa a casi todos|No le ocurre a nadie|Entre una de cada veinte y una de cada diez personas.",
      "¿Qué error tiene decir «el test diagnosticó un 16 %»?|Los cuestionarios no diagnostican|El 16 % era de niños pequeños|El test medía la ansiedad social|Señalan casos probables que hay que confirmar."
    ],
    inc: [
      "Motivos de que cambie la prevalencia|El número de letras del cuestionario|El tipo de muerte|El tiempo transcurrido|Importan la muestra, la muerte, el tiempo y el método."
    ],
    seq: [
      "Ordena de menor a mayor proporción|Alemania con el DSM-5-TR>Muertes no violentas>Muestras de voluntarios>Muertes no naturales"
    ],
    cls: [] },
  { t: "Qué lo mantiene",
    tip: "Boelen propuso tres procesos que se alimentan: la pérdida no se integra en la propia historia, las interpretaciones cierran salidas y la evitación impide aprender. Hay evitación ansiosa (lugares, fotos) y depresiva (dejar actividades). Pasar horas con las fotos también puede ser una forma de no tocar el presente.",
    v: [
      "Paul Boelen=Autor principal del modelo cognitivo-conductual del duelo complicado",
      "Pérdida sin integrar=Cada recuerdo golpea como si fuera una noticia",
      "Creencia que cierra=«Si me río, lo traiciono»",
      "Evitación ansiosa=No pasar por el hospital ni ver fotos",
      "Evitación depresiva=Dejar las actividades porque «ya no me llenarán»",
      "Vivir en el pasado=Usar las fotos para no tocar un presente sin la persona",
      "Núcleo accumbens=Zona ligada a la recompensa que activaban los recordatorios",
      "Creencias típicas=Cuestionario sobre pensamientos que bloquean el duelo"
    ],
    g: [
      "La evitación alivia hoy y ___ el problema mañana.|mantiene|resuelve|olvida",
      "Dejar el coro porque «ya no me llenará» es evitación ___.|depresiva|ansiosa|social",
      "En el modelo hay ___ procesos que se alimentan entre sí.|tres|cinco|ocho",
      "«Si empiezo a llorar, no podré parar» es una ___.|creencia|etapa|tarea",
      "El estudio del núcleo accumbens fue ___ y no sirve para diagnosticar.|pequeño|definitivo|mundial"
    ],
    tf: [
      "La evitación es inofensiva porque alivia.|F|Impide aprender que el recuerdo se puede soportar.",
      "Pasar horas con las fotos puede ser una manera de evitar el presente.|V",
      "Una resonancia permite diagnosticar el duelo prolongado.|F|Solo hay una hipótesis a partir de un estudio pequeño.",
      "Las creencias y la evitación se refuerzan entre sí.|V"
    ],
    q: [
      "«Sin él no soy nadie» pertenece a…|las interpretaciones|la evitación ansiosa|la falta de integración|Es una creencia que cierra salidas.",
      "Ramiro da un rodeo para no ver el hospital. ¿Qué es?|Evitación ansiosa|Evitación depresiva|Oscilación sana|Se aparta de lo que recuerda la muerte.",
      "¿Cuál es la pregunta clínica del modelo?|¿Por qué no cambia?|¿Por qué duele tanto?|¿Quién tuvo la culpa?|La intensidad se entiende; importa qué la mantiene.",
      "Lleva un año y cada foto la golpea «como si me llamaran otra vez». ¿Qué proceso es?|Pérdida sin integrar|Evitación depresiva|Resiliencia|El dato no se ha unido al resto de su historia."
    ],
    inc: [
      "Procesos del modelo de Boelen|La negociación con la muerte|La evitación|Las creencias negativas|La negociación es una etapa de Kübler-Ross."
    ],
    seq: [],
    cls: [
      "¿Qué evitación es?|Ansiosa: no mirar fotos; cambiar de calle|Depresiva: dejar el coro; no quedar con amigas porque no servirá"
    ] },
  { t: "La polémica del diagnóstico",
    tip: "A favor: nombra un sufrimiento que no remite y abre la puerta a tratamientos. En contra: puede convertir en enfermedad una pena larga, estigmatizar y tapar causas sociales. Eisma pidió un punto medio. Tres preguntas protegen: qué es normal en su entorno, si hay movimiento y qué gana con el diagnóstico.",
    v: [
      "Medicalización=Tratar como enfermedad una reacción que no lo es",
      "Argumento a favor=Permite investigar y dar tratamientos específicos",
      "Argumento en contra=Puede estigmatizar una pena larga",
      "Eisma (2023)=Revisión que pide un punto medio en la polémica",
      "¿Hay movimiento?=Pregunta que importa más que la intensidad de hoy",
      "Norma del entorno=Lo que se espera en esa familia, cultura o religión",
      "Utilidad del diagnóstico=Que abra la puerta a una ayuda eficaz",
      "Causa social tapada=Una muerte injusta que nadie investiga"
    ],
    g: [
      "Convertir una pena en enfermedad se llama ___.|medicalizar|integrar|oscilar",
      "Importa si algo ha ___ en seis meses.|cambiado|llovido|costado",
      "Un año de luto riguroso puede ser una ___ familiar.|tradición|enfermedad|trampa",
      "Sin nombre, se trataba a estas personas como ___.|depresivas|fóbicas|resilientes",
      "El diagnóstico tiene sentido si abre la puerta a una ___ eficaz.|ayuda|multa|herencia"
    ],
    tf: [
      "Llorar al año de la muerte basta para diagnosticar.|F|Es corriente; hacen falta más criterios.",
      "El diagnóstico puede servir para acceder a un tratamiento.|V",
      "Los críticos no tienen ningún argumento razonable.|F|Preocupan el estigma, los fármacos y olvidar causas sociales.",
      "Eisma propuso acercar los criterios de los dos manuales.|V"
    ],
    q: [
      "Una viuda viste de negro un año, como en su pueblo, y su vida sigue. ¿Qué concluyes?|Encaja con su entorno|Tiene un duelo prolongado|Hay que pedirle que cambie|El criterio cultural evita diagnosticar de más.",
      "Dos personas lloran igual. Una ha retomado cosas y la otra sigue como el primer día. ¿Qué pesa?|El movimiento|El número de lágrimas|La edad|Que algo cambie importa más que la intensidad de hoy.",
      "¿Cuál es un argumento a favor del diagnóstico?|Permite tratamientos específicos|Evita hablar de la muerte|Fija el mismo plazo para todos|Sin nombre se aplicaban tratamientos con resultados pobres.",
      "Una madre reclama que se investigue la muerte de su hijo. ¿Qué riesgo tendría solo diagnosticarla?|Tapar una injusticia|Alargar su vida social|Mejorar su sueño|La etiqueta no debe borrar las causas sociales."
    ],
    inc: [
      "Preguntas que ayudan a no diagnosticar de más|¿Cuántas fotos conserva?|¿Qué es normal en su entorno?|¿Ha habido cambios?|Guardar fotos no dice nada por sí solo."
    ],
    seq: [],
    cls: [
      "¿A favor o en contra del diagnóstico?|A favor: abre la puerta a la ayuda; permite investigar|En contra: puede estigmatizar; puede medicalizar la pena"
    ] }
] },
{ n: 8, t: "Quién corre más riesgo", cap: 3, pir: "media", mods: [
  { t: "Lo que había antes",
    tip: "Con 120 estudios y 61.580 personas, los predictores más fuertes eran previos a la muerte: los síntomas de duelo (r = ,39) y la depresión (r = ,30). Después, asociaciones pequeñas: apego ansioso, menos ingresos, perder a un hijo o a la pareja, muerte inesperada o violenta. También pesa la dependencia.",
    v: [
      "Buur et al. (2024)=Revisión de 120 estudios sobre factores de riesgo",
      "Duelo previo a la muerte=Predictor más fuerte en la revisión, con una correlación de ,39",
      "Depresión previa=Segundo predictor más fuerte, con una correlación de ,30",
      "Apego ansioso=Estilo con miedo al abandono; asociación pequeña",
      "Dependencia=No poder imaginarse siendo alguien sin el otro",
      "Relación conflictiva=No siempre empeora el duelo",
      "Parentesco de riesgo=Perder a un hijo o a la pareja",
      "Asociación pequeña=La de los ingresos, el sexo o el tipo de muerte"
    ],
    g: [
      "Los dos factores más potentes son ___ a la pérdida.|anteriores|posteriores|ajenos",
      "El segundo predictor fue la ___ previa.|depresión|alegría|mudanza",
      "El apego ___ se asoció a más síntomas.|ansioso|seguro|ausente",
      "Querer mucho no es un factor de ___.|riesgo|unión|cuidado",
      "Perder a un ___ aumenta el riesgo.|hijo|vecino|colega"
    ],
    tf: [
      "Cuanto más se quiere a alguien, más patológico es el duelo.|F|Pesan más la depresión previa y la dependencia.",
      "Una relación conflictiva empeora siempre el duelo.|F|No siempre; influye más la dependencia.",
      "La muerte violenta aumenta el riesgo.|V",
      "El duelo intenso durante la enfermedad predice el de después.|V"
    ],
    q: [
      "¿Qué dato de la historia te haría seguir más de cerca a una viuda?|Depresión previa|Un matrimonio feliz|Tener nietos|Fue el segundo predictor más fuerte.",
      "«No sé quién soy sin él», dice Luz, que nunca tomó decisiones sola. ¿Qué factor es?|Dependencia|Apego seguro|Resiliencia|Cuesta imaginarse siendo alguien sin el otro.",
      "¿Qué peso tuvo el apego ansioso en Buur et al. (2024)?|Pequeño|El mayor de todos|Nulo|Los más fuertes fueron duelo y depresión previos.",
      "¿Cuál de estos factores existía antes de la muerte?|Síntomas de duelo en la enfermedad|Las deudas al enviudar|La falta de apoyo tras el funeral|Los otros aparecen después."
    ],
    inc: [
      "Factores que aumentan el riesgo|Haber querido mucho a la persona|Depresión previa|Perder a un hijo|El amor no es un factor de riesgo."
    ],
    seq: [],
    cls: [] },
  { t: "Cómo ocurrió la muerte",
    tip: "Las circunstancias importan por lo que dejan por hacer: muerte violenta, repentina, con mucho sufrimiento, con impedimentos para despedirse o que se cree evitable. Obligan a dos trabajos: llorar a la persona y digerir cómo murió. Tras una muerte inesperada aumentan depresión, pánico y estrés postraumático.",
    v: [
      "Muerte violenta=Homicidio, accidente o suicidio",
      "Muerte repentina=La que no permite despedirse",
      "Muerte con impedimentos=Sin poder acompañar ni celebrar un funeral",
      "Muerte que se cree evitable=Error médico o llamada que no se atendió",
      "Dos trabajos=Llorar a la persona y digerir cómo murió",
      "Keyes et al. (2014)=Encuesta a 27.534 adultos estadounidenses",
      "Juicio abierto=Proceso que puede mantener la herida sin cerrar",
      "Final con sufrimiento=Muerte con decisiones difíciles, como retirar un tratamiento"
    ],
    g: [
      "Una mala muerte obliga a hacer ___ trabajos.|dos|cinco|catorce",
      "En Keyes et al., la muerte ___ fue la experiencia traumática más común.|inesperada|anunciada|imaginada",
      "Durante la ___ de covid-19 muchas familias no pudieron despedirse.|pandemia|campaña|huelga",
      "La muerte que se cree ___ alimenta culpa y rabia.|evitable|natural|tranquila",
      "El homicidio y el accidente son muertes ___.|violentas|esperadas|dulces"
    ],
    tf: [
      "Un juicio pendiente puede mantener todo abierto.|V",
      "Cómo muere alguien no influye en el duelo.|F|Añade imágenes, preguntas o asuntos sin resolver.",
      "Tras una muerte inesperada solo aumenta la depresión.|F|También el pánico y el estrés postraumático.",
      "Retirar un tratamiento puede dejar dudas difíciles en la familia.|V"
    ],
    q: [
      "Un hijo no pudo entrar en el hospital durante la pandemia. ¿Qué circunstancia es?|Muerte con impedimentos|Muerte violenta|Duelo anticipado|No pudo acompañar ni despedirse.",
      "«Si el médico hubiera mirado bien…» ¿Qué factor aparece?|Muerte que se cree evitable|Apego ansioso|Estresor secundario|Alimenta la rabia y la culpa.",
      "¿Cuáles son los dos trabajos tras una mala muerte?|Llorarla y digerir cómo fue|Olvidarla y volver a casarse|Recoger sus cosas y mudarse|La escena se suma a la ausencia.",
      "¿Qué encontraron Keyes et al. (2014) tras una muerte inesperada?|Más primeros episodios de trastornos|Menos ansiedad a cualquier edad|Cambios solo en la infancia|Aumentaban a casi cualquier edad."
    ],
    inc: [
      "Circunstancias que complican el duelo|Haber podido despedirse|Una muerte violenta|No celebrar un funeral|Despedirse suele facilitar las cosas."
    ],
    seq: [],
    cls: [
      "¿Qué circunstancia es?|Violenta: un homicidio; un accidente de tráfico|Con impedimentos: no poder ver el cuerpo; funeral suspendido|Evitable: un error médico; una llamada sin atender"
    ] },
  { t: "Lo que pasa después",
    tip: "Lo que viene después sí se puede cambiar. Cuentan el apoyo que se siente, los estresores secundarios (deudas, mudanza, trámites), cómo se afronta y la salud. Una gestoría puede ayudar más que una técnica psicológica. Dos hermanas que pierden a la misma madre no han perdido lo mismo.",
    v: [
      "Apoyo percibido=El que la persona siente; importa más que el número",
      "Estresor secundario=Problema que la muerte encadena: deudas, mudanza, pleitos",
      "Gestoría=Ayuda práctica que a veces supera a una técnica psicológica",
      "Afrontamiento que empeora=Rumiación y evitación persistentes",
      "Salud descuidada=Dejar la medicación, beber más o dormir con pastillas meses",
      "Inés=Hermana del ejemplo que pierde a su madre y también la casa",
      "Lo modificable=Lo que ocurre después de la muerte",
      "Hermana que llama los domingos=Ejemplo de apoyo de calidad"
    ],
    g: [
      "Importa más la ___ del apoyo que el número.|calidad|distancia|edad",
      "Una deuda que aparece al enviudar es un estresor ___.|secundario|previo|leve",
      "Lo que viene después de la muerte se puede ___.|cambiar|predecir|heredar",
      "Dejar la ___ añade problemas propios.|medicación|puerta|radio",
      "Inés y Clara pierden a la misma madre, pero no las mismas ___.|cosas|fotos|horas"
    ],
    tf: [
      "Diez mensajes de pésame equivalen a una hermana que llama cada semana.|F|Cuenta la calidad del apoyo, no el número.",
      "Resolver los papeles puede ser una ayuda importante.|V",
      "La muerte afecta igual a todos los hermanos.|F|Cada uno pierde cosas distintas.",
      "La rumiación persistente empeora el pronóstico.|V"
    ],
    q: [
      "Tras enviudar, a Sole le reclaman una deuda y debe mudarse. ¿Qué puede ayudar ya?|Ayuda con los trámites|Una lista de etapas|Un libro sobre la muerte|Los estresores secundarios también mantienen el malestar.",
      "¿Qué tiene de útil fijarse en lo que pasa después?|Es lo que se puede cambiar|Es lo único que influye|Es lo que menos importa|Lo anterior a la muerte ya no se modifica.",
      "Inés cuidaba a su madre y vivía con ella. ¿Qué más pierde?|Casa y papel de cuidadora|Solo una rutina de domingo|Nada distinto que su hermana|Las pérdidas que acompañan a la muerte no son iguales.",
      "¿Qué pregunta explora el apoyo percibido?|¿Con quién sientes que cuentas?|¿Cuántos contactos tienes?|¿Cuántos fueron al funeral?|Lo que protege es sentir el apoyo."
    ],
    inc: [
      "Estresores secundarios|La muerte misma|Un pleito por la herencia|Una mudanza forzosa|La muerte es la pérdida; lo demás se encadena a ella."
    ],
    seq: [],
    cls: [] },
  { t: "Del factor de riesgo a la persona",
    tip: "Un factor de riesgo habla de grupos, no de una persona. Sirve para decidir cuánta atención ofrecer. El modelo de salud pública propone tres niveles: 58,4 % bajo, 35,2 % moderado y 6,4 % alto. Errores: sumar factores como puntos, anunciar el futuro y olvidar lo que protege.",
    v: [
      "Factor de riesgo=Hace más probable un problema; no lo determina",
      "Modelo de salud pública=Apoyo en tres niveles según el riesgo",
      "Riesgo bajo=58,4 %: familia, amigos e información",
      "Riesgo moderado=35,2 %: además, grupos o un profesional no especialista",
      "Riesgo alto=6,4 %: valoración y tratamiento especializados",
      "Anunciar el futuro=Error de convertir un factor en condena",
      "Factor protector=Lo que reduce el riesgo, como el apoyo percibido",
      "Sumar como puntos=Error de creer que tres factores débiles valen uno fuerte"
    ],
    g: [
      "Un factor de riesgo habla de ___.|grupos|destinos|culpas",
      "El nivel alto reunió al ___ % de las personas.|6,4|35,2|58,4",
      "«Lo va a pasar fatal» puede convertirse en una ___.|expectativa|ayuda|terapia",
      "Hay que preguntar también por lo que ___.|protege|molesta|falta",
      "El modelo no convierte a todo el mundo en ___.|paciente|amigo|experto"
    ],
    tf: [
      "La mayoría de las personas con dos factores de riesgo no desarrolla el trastorno.|V",
      "Tres factores débiles equivalen siempre a uno fuerte.|F|No se suman como puntos.",
      "Las personas de riesgo bajo necesitan terapia preventiva.|F|Les ayudan su entorno y la información.",
      "Alguien sin factores de riesgo puede desarrollar un duelo prolongado.|V"
    ],
    q: [
      "Una persona de riesgo moderado pide apoyo. ¿Qué encaja?|Un grupo o voluntariado|Terapia intensiva obligatoria|Nada, ya se le pasará|Es el nivel de apoyo intermedio.",
      "«Con lo que has vivido, caerás en una depresión.» ¿Qué error hay?|Anunciar el futuro|Sumar factores|Ignorar la muerte|Un dato de grupo no predice a una persona.",
      "¿Para qué sirven los factores de riesgo?|Para graduar la atención|Para diagnosticar sin entrevista|Para saber quién sufrirá|Ayudan a decidir cuánto apoyo ofrecer.",
      "La evitación persistente, al formular el caso, es un factor…|mantenedor|desencadenante|predisponente|Impide que el duelo cambie."
    ],
    inc: [
      "Errores al usar los factores|Preguntar por lo que funciona|Anunciar el futuro|Sumarlos como puntos|Preguntar por lo que protege es un acierto."
    ],
    seq: [],
    cls: [
      "¿Qué nivel de apoyo corresponde?|Bajo: familia y amigos; información|Moderado: grupo de apoyo; voluntariado|Alto: valoración especializada; tratamiento específico"
    ] }
] }
);

// SAIMAP Psicología · Duelo patológico · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Distinguir y evaluar", cap: 3, pir: "alta", mods: [
  { t: "Duelo y depresión",
    tip: "En el duelo el dolor apunta a la persona que falta, viene en oleadas y la culpa es concreta. En la depresión apunta a uno mismo, es más constante y la culpa es general. El DSM-5 eliminó en 2013 la exclusión por duelo, así que los dos diagnósticos pueden coincidir. Ante pensamientos de muerte hay que preguntar siempre.",
    v: [
      "Oleadas=Forma típica del dolor en el duelo, con ratos de descanso",
      "Culpa concreta=«No fui el jueves»; más propia del duelo",
      "Culpa general=«Todo lo hago mal»; más propia de la depresión",
      "Exclusión por duelo=Norma del DSM-IV eliminada en 2013",
      "Wakefield y First (2012)=Defendieron mantener la exclusión por duelo",
      "Desvalorización=Sentir «no valgo», típico de la depresión",
      "Boelen y van den Bout (2005)=Hallaron que duelo, depresión y ansiedad son grupos de síntomas separados",
      "«Quisiera estar con ella»=Deseo de reencuentro que obliga a preguntar"
    ],
    g: [
      "En la depresión el ánimo bajo es más ___.|constante|breve|ruidoso",
      "En el duelo el dolor apunta a la ___ que falta.|persona|explicación|rutina",
      "La exclusión por duelo desapareció con el ___.|DSM-5|DSM-IV|ICD-9",
      "La norma antigua abarcaba los ___ primeros meses tras la muerte.|dos|seis|doce",
      "«No valgo» es un dato que orienta a ___.|depresión|duelo|pánico"
    ],
    tf: [
      "Hoy no se puede diagnosticar depresión en los dos primeros meses de duelo.|F|Esa exclusión se eliminó en 2013 y decide el juicio clínico.",
      "Duelo prolongado y depresión coinciden a menudo.|V",
      "En el duelo la autoestima suele hundirse del todo.|F|La desvalorización general es propia de la depresión.",
      "Una culpa por un hecho preciso es más propia del duelo.|V"
    ],
    q: [
      "¿Qué frase orienta más a una depresión?|«Todo lo hago mal»|«No fui a verlo el jueves»|«Me acuerdo de él al cenar»|La culpa general y la desvalorización apuntan a uno mismo.",
      "Una mujer llora al ver una foto y luego disfruta con su nieta. ¿Qué patrón es?|Oleadas de duelo|Depresión mayor|Estrés postraumático|Quedan huecos de descanso entre las olas.",
      "«Quisiera estar con ella», dice un viudo. ¿Qué haces?|Preguntar por ideas de suicidio|Tranquilizarte, es normal|Cambiar de conversación|La diferencia orienta, pero no tranquiliza.",
      "¿Qué temían quienes quitaron la exclusión por duelo?|Dejar sin ayuda a personas graves|Que aumentaran los funerales|Que nadie pidiera una consulta|Defendían tratar la depresión grave aunque hubiera una muerte reciente."
    ],
    inc: [
      "Rasgos más propios del duelo|Sentirse inútil en todo|Pena en oleadas|Culpa por un hecho concreto|Sentirse inútil en todo orienta a depresión."
    ],
    seq: [],
    cls: [
      "¿Duelo o depresión?|Duelo: echar de menos a alguien; culpa por un hecho|Depresión: «no valgo nada»; ánimo bajo casi constante"
    ] },
  { t: "Duelo y estrés postraumático",
    tip: "En el duelo prolongado mandan el anhelo y la búsqueda de cercanía; en el estrés postraumático, el miedo y la escena de la muerte. El DSM-5-TR pide que la muerte fuera violenta o accidental si uno no estaba presente. Pueden darse los dos: se decide qué tratar primero según lo que bloquee y el riesgo.",
    v: [
      "Imagen del duelo=La persona, a menudo en momentos buenos",
      "Imagen del trauma=La escena de la muerte",
      "Búsqueda de cercanía=Fotos, ropa o lugares de quien murió",
      "Búsqueda de seguridad=Meta de quien vive en amenaza",
      "Evitación en el duelo=Huir de lo que confirma que no está",
      "Evitación en el trauma=Huir de lo que recuerda el peligro",
      "Muerte violenta o accidental=Requisito si uno no estaba presente",
      "Qué tratar primero=Se decide según lo que más bloquee y el riesgo"
    ],
    g: [
      "En el estrés postraumático manda el ___.|miedo|anhelo|alivio",
      "En el duelo prolongado se busca ___.|cercanía|seguridad|venganza",
      "En el trauma se evita lo que recuerda el ___.|peligro|cariño|dinero",
      "Saber de una muerte por cáncer no cumple el requisito de muerte violenta o ___.|accidental|esperada|lenta",
      "En el duelo pueden convivir la búsqueda y la ___.|evitación|manía|amnesia"
    ],
    tf: [
      "La muerte esperada de un padre por cáncer cumple el criterio de trauma.|F|No fue violenta ni accidental, por doloroso que sea.",
      "Tras un accidente pueden darse a la vez duelo prolongado y trauma.|V",
      "En el trauma vuelven sobre todo los recuerdos felices.|F|Vuelve la escena de la muerte.",
      "Una persona en duelo puede guardar fotos y evitar el hospital.|V"
    ],
    q: [
      "Nora revive cada noche el choque en que murió su hermano y evita los coches. ¿Qué predomina?|Estrés postraumático|Duelo prolongado|Depresión|Mandan la escena y la amenaza.",
      "Pablo pasa horas con la ropa de su mujer y solo desea tenerla cerca. ¿Qué predomina?|El anhelo|La amenaza|La desvalorización|Busca cercanía, no seguridad.",
      "Coinciden trauma y duelo tras un accidente. ¿Cómo se decide el orden?|Por lo que más bloquee y el riesgo|Siempre se empieza por el duelo|Se espera a que uno desaparezca|Cada caso marca la prioridad.",
      "¿Qué pregunta separa mejor los dos cuadros?|¿Qué imagen vuelve?|¿Qué edad tenía?|¿Quién fue al funeral?|La persona o la escena: el contenido orienta."
    ],
    inc: [
      "Sobre el estrés postraumático tras una muerte|El anhelo es su emoción principal|Vuelve la escena|Se evita lo que recuerda el peligro|El anhelo es propio del duelo prolongado."
    ],
    seq: [],
    cls: [
      "¿Duelo prolongado o estrés postraumático?|Duelo prolongado: anhelo; buscar su ropa|Estrés postraumático: amenaza; imágenes del choque"
    ] },
  { t: "La entrevista",
    tip: "Evaluar un duelo se parece a escuchar una historia. Se puede empezar por la persona que murió, seguir por la muerte y el después, y llegar al día de hoy: qué evita, qué busca y qué ha cambiado. No faltan la historia previa, los apoyos, las creencias, la seguridad y lo que espera de la ayuda.",
    v: [
      "«Háblame de él»=Comienzo que cambia el tono de la entrevista",
      "Un día normal=Pregunta para saber cómo está ahora, de la mañana a la noche",
      "Qué evita y qué busca=Lugares, objetos, personas y fechas",
      "Qué ha cambiado=Señal de movimiento desde los primeros meses",
      "Historia previa=Otras pérdidas, depresión, consumo y salud física",
      "Seguridad=Parte de la entrevista sobre ideas de suicidio",
      "«¿Qué se hace en tu familia?»=Manera de preguntar por la cultura sin suponer",
      "«¿En qué lo notaría tu hija?»=Pregunta que ayuda a imaginar una mejoría"
    ],
    g: [
      "Un buen comienzo es preguntar por la ___ que murió.|persona|herencia|factura",
      "Se pregunta por un día ___ para saber cómo está ahora.|normal|festivo|perdido",
      "Conviene preguntar por la cultura sin dar nada por ___.|supuesto|escrito|acabado",
      "La entrevista incluye preguntas sobre ___.|seguridad|astrología|política",
      "También se pregunta qué ___ de la ayuda.|espera|cobra|teme perder"
    ],
    tf: [
      "La entrevista debe seguir una lista cerrada en orden fijo.|F|Se parece más a escuchar una historia; el orden es orientativo.",
      "Preguntar qué ha cambiado ayuda a ver si hay movimiento.|V",
      "Conocer la religión del paciente basta para saber cómo vive la muerte.|F|Hay que preguntar qué se hace en su familia.",
      "El consumo de alcohol forma parte de la historia que se explora.|V"
    ],
    q: [
      "¿Qué primera pregunta cambia más el tono?|«¿Cómo se llamaba?»|«¿Cuántos meses hace?»|«¿Tomas medicación?»|Empezar por la persona abre la conversación.",
      "Alberto dice que está «como siempre». ¿Qué pregunta concreta más?|Cuéntame un día normal|¿Estás deprimido o no?|¿Has pasado ya la ira?|Un día entero muestra sueño, comida, contactos y huecos.",
      "Una familia guarda un luto muy estricto. ¿Cómo lo abordas?|Pregunto qué se hace en su familia|Lo tomo directamente como síntoma|Lo comparo con mis costumbres|La cultura se pregunta, no se supone.",
      "¿Para qué sirve preguntar qué notaría su hija si mejorase?|Para concretar un cambio|Para que la hija decida|Para medir la culpa|Convierte «estar mejor» en algo visible."
    ],
    inc: [
      "Contenidos de la entrevista|Convencerle de que no llore|Qué evita y qué busca|Apoyos y creencias|La entrevista explora; no corrige el llanto."
    ],
    seq: [
      "Ordena el comienzo de la entrevista|La persona que murió>La muerte>El después inmediato>Cómo está ahora"
    ],
    cls: [] },
  { t: "Cuestionarios y riesgo de suicidio",
    tip: "Los cuestionarios ordenan la información y permiten ver cambios, pero no diagnostican. ICG: 19 preguntas; PG-13-R: 13, adaptado al DSM-5-TR; TGI-SR+: cubre los dos manuales; BGQ: 5 para cribar. Por el suicidio se pregunta siempre, con palabras claras. Preguntar no da ideas. Con un plan, no se deja sola a la persona: 112 o 024.",
    v: [
      "ICG=Inventario de Duelo Complicado, 19 preguntas; corte clásico superior a 25",
      "PG-13-R=13 preguntas ajustadas al DSM-5-TR",
      "TGI-SR+=Autoinforme que cubre DSM-5-TR y CIE-11",
      "BGQ=Cribado rápido de 5 preguntas",
      "TRIG=Inventario Texas: conductas pasadas y sentimientos actuales",
      "Cribado=Prueba breve que señala a quién evaluar mejor",
      "024=Línea que atiende la conducta suicida las 24 horas en España",
      "Señales de urgencia=Plan, medios a mano, intentos previos o mucha desesperanza"
    ],
    g: [
      "El ICG tiene ___ preguntas.|19|5|50",
      "Para el cribado rápido en atención primaria está el ___.|BGQ|TRIG|ICG",
      "Preguntar por el suicidio no da ___.|ideas|alivio|datos",
      "Ante un peligro inmediato se llama al ___.|112|091|010",
      "Los cuestionarios no ___.|diagnostican|orientan|comparan"
    ],
    tf: [
      "Un ICG alto a las tres semanas demuestra un duelo prolongado.|F|Al principio las puntuaciones son altas porque el duelo es así.",
      "El PG-13-R se ajusta a los criterios del DSM-5-TR.|V",
      "Preguntar por el suicidio mete la idea en la cabeza.|F|No aumenta el riesgo y suele aliviar.",
      "Si hay un plan y medios a mano, no se deja sola a la persona.|V"
    ],
    q: [
      "¿Qué cuestionario cubre a la vez los dos manuales?|TGI-SR+|TRIG|BGQ|Es un autoinforme para DSM-5-TR y CIE-11.",
      "Un paciente dice que tiene un plan para quitarse la vida. ¿Qué procede?|Acompañarlo y pedir atención urgente|Citarlo de nuevo dentro de un mes|Pedirle que escriba una carta|En España, el 112; el 024 atiende las 24 horas.",
      "¿Cuál es una pregunta directa y adecuada?|¿Has pensado en quitarte la vida?|No estarás pensando tonterías, ¿verdad?|¿Estás bien, dentro de lo que cabe?|Las otras dos invitan a contestar lo que se espera.",
      "¿Qué falta para diagnosticar con un PG-13-R alto?|Entrevista, plazo y deterioro|Otro cuestionario más largo|La opinión de un familiar|El cuestionario señala; la entrevista confirma."
    ],
    inc: [
      "Sobre los cuestionarios de duelo|Sustituyen a la entrevista|Permiten ver cambios|El TRIG no sigue los criterios actuales|Ninguno sustituye a la entrevista."
    ],
    seq: [
      "Ordena las preguntas sobre el suicidio, de más general a más concreta|¿Has pensado en morirte?>¿Has pensado en quitarte la vida?>¿Has pensado cómo?>¿Has dado algún paso?"
    ],
    cls: [] }
] },
{ n: 10, t: "Cuando la muerte fue un suicidio", cap: 4, pir: "media", mods: [
  { t: "Las preguntas que no paran",
    tip: "El duelo por suicidio comparte casi todo con otros duelos. Jordan señaló tres diferencias: los temas (el porqué, la culpa, el rechazo), el entorno (silencio y estigma) y el efecto en la familia. El sesgo retrospectivo convierte en señal lo que entonces no lo era. El suicidio no tiene una sola causa.",
    v: [
      "Superviviente=Persona en duelo por un suicidio; no quien sobrevive a un intento",
      "Persona expuesta=Quien conocía a quien murió; unas 135 por suicidio",
      "Cerel et al. (2019)=Calcularon 135 personas expuestas por cada suicidio",
      "Jordan (2001)=Señaló tres diferencias del duelo por suicidio",
      "Sesgo retrospectivo=Ver como evidente algo que no lo era antes del final",
      "El porqué=Pregunta que lleva a repasar los últimos días",
      "Causa múltiple=El suicidio nunca se debe a un único motivo",
      "Seis personas=Cifra de afectados que se repitió sin datos"
    ],
    g: [
      "Quien pierde a alguien por suicidio se llama a menudo ___.|superviviente|intermediario|cuidador",
      "Ver todo claro cuando ya se sabe el final es el sesgo ___.|retrospectivo|optimista|social",
      "Según Cerel et al., quedan expuestas unas ___ personas.|135|6|1.000",
      "El suicidio no tiene una sola ___.|causa|familia|fecha",
      "El INE contó en España ___ muertes por suicidio en 2025.|3.955|395|39.550"
    ],
    tf: [
      "«Superviviente» se refiere aquí a quien sobrevivió a un intento.|F|Es quien está de duelo por un suicidio.",
      "Una discusión del día anterior explica por sí sola un suicidio.|F|Se suman sufrimiento, circunstancias y momento.",
      "Este duelo tiene anhelo y oleadas, como los demás.|V",
      "Un detalle que hoy parece una señal pudo no serlo entonces.|V"
    ],
    q: [
      "«Me dijo que estaba cansado; tenía que haberlo visto.» ¿Qué actúa?|El sesgo retrospectivo|La negación|Una pérdida ambigua|El final conocido cambia el valor del detalle.",
      "¿Qué diferencia señaló Jordan en el entorno?|Silencios y estigma|Un exceso de ayuda|Más visitas|Las otras diferencias son los temas y la familia.",
      "¿Cómo responder al «¿por qué lo hizo?»?|Hablando de varias causas|Buscando al responsable|Diciendo que fue un impulso|Ninguna frase ni discusión lo explica entero.",
      "¿Qué significa estar «expuesto» en el cálculo de 135?|Haber conocido a quien murió|Haber presenciado la muerte|Tener una depresión previa|No todas esas personas quedan igual de afectadas."
    ],
    inc: [
      "Sobre el duelo por suicidio|No se parece en nada a otros duelos|Suele incluir la búsqueda de un porqué|Afecta a la comunicación familiar|Comparte casi todo con los demás duelos."
    ],
    seq: [],
    cls: [] },
  { t: "Estigma y silencio",
    tip: "En 3.432 adultos jóvenes británicos, quienes perdieron a alguien por suicidio percibían más estigma, vergüenza y culpa. Las palabras cuentan: «murió por suicidio» informa; «cometió suicidio» recuerda a un delito. Cada familia decide qué contar. El secreto absoluto tiene un coste, sobre todo para los niños.",
    v: [
      "«Murió por suicidio»=Expresión que informa sin juzgar",
      "«Cometió suicidio»=Expresión que recuerda a un delito o un pecado",
      "Estigma percibido=Sentirse juzgado por cómo murió la persona",
      "Pitman et al. (2016)=Estudio británico con adultos jóvenes en duelo repentino",
      "«Lo consiguió»=Frase que presenta la muerte como un logro; se evita",
      "«Fue un cobarde»=Juicio que daña; tampoco ayuda «fue muy valiente»",
      "Secreto absoluto=Silencio que los niños acaban descubriendo por otros",
      "Dar ejemplo=Lo que hace quien acompaña, sin corregir a la familia"
    ],
    g: [
      "«Cometió» recuerda a un ___.|delito|premio|rito",
      "La expresión recomendada es «murió ___ suicidio».|por|con|sin",
      "El estigma alcanzaba a familiares y a ___.|amigos|jueces|médicos",
      "Cada ___ decide qué, a quién y cuándo contarlo.|familia|vecino|periódico",
      "El secreto absoluto tiene un coste, sobre todo para los ___.|niños|médicos|abogados"
    ],
    tf: [
      "Hay que corregir a la familia cada vez que dice «cometió».|F|Quien acompaña da ejemplo; no se trata de prohibir.",
      "Llamar valiente a quien se suicidó tampoco ayuda.|V",
      "El estigma solo lo perciben los padres.|F|También lo percibían los amigos.",
      "Una familia puede elegir a quién contárselo.|V"
    ],
    q: [
      "En el velatorio preguntan «¿de qué murió?». ¿Qué le dices a la familia?|Que decide qué quiere contar|Que debe decir que fue un infarto|Que tiene que explicar los detalles|La decisión es suya y puede cambiar.",
      "¿Qué titular es más cuidadoso?|«Muere por suicidio un vecino»|«Un vecino comete suicidio»|«Un vecino consigue quitarse la vida»|Informa sin juzgar y sin presentarlo como logro.",
      "¿Qué encontró el estudio con 3.432 jóvenes?|Más estigma tras un suicidio|Menos culpa en los amigos|Ninguna diferencia entre muertes|También más vergüenza y responsabilidad.",
      "Una madre oculta a su hijo la causa de la muerte del padre. ¿Qué riesgo hay?|Que se entere por otros|Que deje de crecer|Que olvide a su padre|Se pierde también la confianza."
    ],
    inc: [
      "Expresiones que conviene evitar|«Murió por suicidio»|«Cometió suicidio»|«Lo consiguió»|La primera es la recomendada."
    ],
    seq: [],
    cls: [
      "¿Informa o juzga?|Informa: murió por suicidio; se quitó la vida|Juzga: cometió suicidio; fue un cobarde"
    ] },
  { t: "Qué riesgos hay que vigilar",
    tip: "En el estudio británico, perder a alguien por suicidio se asoció a más intentos posteriores (OR = 1,65), y la asociación dejaba de ser significativa al contar el estigma. En Dinamarca había más trastornos mentales en viudos por suicidio. La gran mayoría no intenta suicidarse. Se pregunta a familiares y amigos, más de una vez.",
    v: [
      "Odds ratio de 1,65=Asociación con intentos posteriores en Pitman et al. (2016a)",
      "Estigma y riesgo=Al tenerlo en cuenta, la asociación perdía significación",
      "Erlangsen et al. (2017)=Registro danés sobre viudedad por suicidio",
      "Riesgo relativo=Compara grupos; no dice qué hará una persona",
      "Fechas señaladas=Aniversario, cumpleaños y Navidad: momentos para preguntar",
      "Encontrar el cuerpo=Experiencia que puede dejar imágenes intrusivas",
      "Preguntar más de una vez=Norma útil porque el riesgo no termina con el funeral",
      "Datos de un solo momento=Límite que impide probar una causa"
    ],
    g: [
      "El estudio británico no halló diferencia en las ___ de suicidio.|ideas|cifras|noticias",
      "Reducir el ___ también es prevención.|estigma|funeral|contacto",
      "La gran ___ no intenta suicidarse.|mayoría|minoría|familia",
      "Hay que preguntar a familiares y también a ___.|amigos|testigos|clientes",
      "El riesgo no termina con el ___.|funeral|verano|trabajo"
    ],
    tf: [
      "Quien pierde a alguien por suicidio acabará intentándolo.|F|La gran mayoría no lo hace; es un riesgo relativo.",
      "Los amigos quedan fuera de este riesgo.|F|También a ellos hay que preguntarles.",
      "Las imágenes de quien halló el cuerpo pueden necesitar tratamiento específico.|V",
      "El estudio de Pitman no permite probar una causa.|V"
    ],
    q: [
      "¿Qué pista práctica da Pitman et al. (2016a)?|Trabajar el estigma|Evitar hablar del tema|Aislar a la familia|Explicaba buena parte de la asociación.",
      "Se acerca el aniversario de la muerte de su hermano por suicidio. ¿Qué haces?|Preguntar otra vez cómo está|Evitar recordarle la fecha|Dar el riesgo por terminado|Las fechas señaladas piden atención.",
      "¿Cómo explicar el OR de 1,65 a una familia?|Más riesgo, y la mayoría no lo intenta|Seis de cada diez lo van a intentar|No significa nada en absoluto|Es un riesgo relativo, no un destino.",
      "¿Qué halló el registro danés en parejas de quien murió por suicidio?|Más trastornos mentales|Menos duelo|Más divorcios|Alrededor de 1,7 veces más en hombres y el doble en mujeres."
    ],
    inc: [
      "Conclusiones prácticas|Preguntar una sola vez basta|Incluir a los amigos|Atender las fechas|Hay que preguntar más de una vez."
    ],
    seq: [],
    cls: [] },
  { t: "Cómo acompañar y cómo contarlo",
    tip: "Al principio ayuda lo concreto: avisos, niños, trámites judiciales. Después, no desaparecer. A un niño se le dice la verdad en la medida de su edad con cuatro piezas: la muerte, una causa comprensible, que no fue culpa suya y quién le cuida. Nunca se incluye el método.",
    v: [
      "Posvención=Apoyo a las personas afectadas después de un suicidio",
      "Explicación al menor=Muerte, causa comprensible, sin culpa y quién le cuida",
      "El método=Lo que no se incluye al explicárselo a un niño",
      "Grupo de supervivientes=Lugar donde oír «a mí también me pasó»",
      "Andriessen et al. (2019)=Revisión con resultados prometedores en programas de varias sesiones",
      "Ayuda de los primeros días=Avisos, niños, autopsia y trámites judiciales",
      "Profesional en duelo=Quien pierde a un paciente; necesita supervisión",
      "«Se puede pedir ayuda»=Mensaje para que la muerte no quede como salida"
    ],
    g: [
      "El apoyo tras un suicidio se llama ___.|posvención|prevención|exposición",
      "Al niño no se le cuenta el ___.|método|nombre|cariño",
      "En las semanas siguientes se agradece que alguien no ___.|desaparezca|llame|cocine",
      "La explicación dice quién le va a ___.|cuidar|castigar|examinar",
      "El profesional que pierde a un paciente necesita ___.|supervisión|un juicio|silencio"
    ],
    tf: [
      "A un niño conviene decirle que fue un accidente.|F|Suele acabar sabiéndolo y pierde también la confianza.",
      "Conviene añadir que se puede pedir ayuda y mejorar.|V",
      "Un psicólogo no está de duelo por un paciente.|F|También lo está y necesita apoyo.",
      "Hay muchos ensayos sobre intervenciones específicas en este duelo.|F|La investigación es escasa, aunque hay resultados prometedores."
    ],
    q: [
      "¿Qué explicación sirve para una niña de 8 años?|«Se quitó la vida; no fue culpa tuya»|«Tuvo un accidente, no preguntes»|«Algún día te contaré un secreto»|Es breve, verdadera y sin detalles del método.",
      "El niño pregunta cómo fue. ¿Qué haces?|Pocas palabras, sin detalles|Contarle todo con precisión|Regañarle por preguntar|Se contesta sin describir el método.",
      "¿Qué ayuda más en los dos primeros días?|Organizar avisos y trámites|Buscar un sentido a la muerte|Repasar las señales perdidas|Lo concreto sostiene al principio.",
      "«Podía haberlo evitado», insiste un padre. ¿Qué funciona mejor?|Ver qué sabía entonces|Decirle que no podía|Pedirle que lo olvide|Discutir provoca un «sí podía» inmediato."
    ],
    inc: [
      "Piezas de la explicación a un niño|Los detalles del método|Que no fue culpa suya|Quién le va a cuidar|El método no se incluye."
    ],
    seq: [
      "Ordena la ayuda tras un suicidio|Resolver lo urgente y concreto>Seguir presente en las semanas siguientes>Ofrecer un grupo de supervivientes>Atender el aniversario"
    ],
    cls: [
      "¿Qué es cada cosa?|Prevención: campaña escolar; formar a docentes|Posvención: grupo de supervivientes; apoyo a la familia tras la muerte"
    ] }
] },
{ n: 11, t: "La muerte de un hijo", cap: 4, pir: "media", mods: [
  { t: "Un orden que se rompe",
    tip: "La muerte de un hijo rompe el orden esperado y el futuro imaginado. En Dinamarca, las madres tenían una mortalidad un 43 % mayor en 18 años; es un aumento sobre una cifra baja. En Estados Unidos, los efectos seguían 18 años después y el propósito vital ayudaba más que el tiempo.",
    v: [
      "Pérdida del futuro imaginado=Con el hijo muere lo que se esperaba vivir con él",
      "Li et al. (2003)=Estudio danés: 43 % más de mortalidad en las madres",
      "Rogers et al. (2008)=Estudio de padres 18 años después de la muerte",
      "Sentido de propósito=Se asociaba a una mejor adaptación",
      "Zetumer et al. (2015)=Más autoacusación e ideas de suicidio tras perder a un hijo",
      "Käthe Kollwitz=Autora de Los padres en duelo; perdió a su hijo Peter",
      "Culpa por no proteger=Sentir que se ha fallado, aunque no haya nada que reprochar",
      "Atención durante años=Lo que aconsejan los datos, y no solo el primer mes"
    ],
    g: [
      "Con el hijo muere también el ___ imaginado.|futuro|barrio|apellido",
      "La mortalidad de las madres danesas era un ___ % mayor.|43|4|430",
      "Se adaptaban mejor quienes sentían un ___ en la vida.|propósito|silencio|castigo",
      "Un 43 % más sobre una cifra baja sigue siendo una cifra ___.|baja|alta|falsa",
      "La culpa puede aparecer aunque no haya ___ que reprocharse.|nada|tiempo|dinero"
    ],
    tf: [
      "El tiempo transcurrido marcaba la diferencia en Rogers et al. (2008).|F|No la marcaba; ayudaba el sentido de propósito.",
      "El 43 % significa que casi la mitad de las madres muere.|F|Es un aumento relativo sobre una cifra baja.",
      "Muchos padres sienten que han fallado en proteger a su hijo.|V",
      "Estas familias merecen atención mucho después del primer mes.|V"
    ],
    q: [
      "Una madre lee «43 % más de mortalidad» y se asusta. ¿Qué le aclaras?|Que parte de una cifra baja|Que el estudio es inventado|Que le pasará a casi la mitad|A esas edades se muere poco; no predice su futuro.",
      "¿Qué se asociaba a mejor adaptación 18 años después?|Tener un propósito|Haber olvidado|Llevar más años|El tiempo por sí solo no bastaba.",
      "¿Qué mostraban quienes tenían duelo complicado por un hijo?|Más autoacusación|Menos culpa|Más indiferencia|También más ideas de suicidio.",
      "¿Qué se pierde además del hijo?|El papel de padre de ese hijo|La capacidad de querer|El derecho a estar triste|Y el futuro que se había imaginado."
    ],
    inc: [
      "Sobre la muerte de un hijo|Basta con seguir a la familia un mes|Puede afectar a la salud durante años|La culpa es frecuente|Los datos aconsejan atención durante años."
    ],
    seq: [],
    cls: [] },
  { t: "La pareja y los hermanos",
    tip: "«La mayoría se separa» es un mito: con más de 100.000 matrimonios finlandeses, el riesgo de divorcio cambió poco. Lo frecuente es el desajuste: cada uno está en un punto distinto. Los hermanos pierden también la atención de sus padres y necesitan oír que su pena cuenta y que no tienen que sustituir a nadie.",
    v: [
      "Finnäs et al. (2018)=Registro finlandés: el divorcio cambió poco",
      "Desajuste en la pareja=Estar en momentos distintos del duelo a la vez",
      "Mito del divorcio=Idea falsa de que la mayoría se separa",
      "Hermanos en duelo=Pierden al hermano y, por un tiempo, la atención de sus padres",
      "Hermano perfecto=El que se esfuerza en no dar más problemas",
      "«¿Cuántos hijos tienes?»=Pregunta sin respuesta correcta; se pueden preparar dos versiones",
      "Volver pronto al trabajo=Conducta que el otro puede vivir como abandono",
      "«No tienes que sustituir a nadie»=Mensaje necesario para un hermano"
    ],
    g: [
      "Lo que sí ocurre en muchas parejas es el ___.|desajuste|divorcio|olvido",
      "El estudio finlandés analizó más de ___ matrimonios.|100.000|100|1.000",
      "Los hermanos pueden quedarse en segundo ___.|plano|curso|piso",
      "El modelo que explica el desajuste sin culpables es el proceso ___.|dual|legal|lineal",
      "Cambiaba bastante más la probabilidad de tener otro ___.|hijo|trabajo|divorcio"
    ],
    tf: [
      "La mayoría de las parejas se rompe cuando muere un hijo.|F|En el registro finlandés el riesgo de divorcio cambió poco.",
      "Un hermano puede intentar ocupar el hueco del que murió.|V",
      "Si uno quiere hablar y el otro no, es que no se quieren.|F|Pueden estar en momentos distintos del duelo.",
      "Algunos padres preparan una respuesta corta y otra completa.|V"
    ],
    q: [
      "Marcos volvió al trabajo a los diez días y Elena lo vive como abandono. ¿Qué les dices?|Que afrontan de formas distintas|Que se separarán pronto|Que uno lo hace mal|El proceso dual lo explica sin buscar culpables.",
      "¿Qué necesita oír un hermano de 10 años?|Que su pena cuenta|Que ahora debe ser fuerte|Que tiene que cuidar a mamá|Y que no fue por algo que pensó o deseó.",
      "Una amiga dice: «Ahora os separaréis, le pasa a casi todos». ¿Qué dato la corrige?|El registro finlandés|El estudio danés de mortalidad|La encuesta australiana|En más de 100.000 matrimonios el efecto fue pequeño.",
      "Una niña saca notas perfectas y no llora desde que murió su hermana. ¿Qué conviene?|Preguntarle cómo está|Felicitarla y no tocar el tema|Ponerla de ejemplo|Quizá intenta no dar más problemas."
    ],
    inc: [
      "Mensajes útiles para los hermanos|«Ahora ocupas su lugar»|«Tu pena cuenta»|«No fue culpa tuya»|No tienen que sustituir a nadie."
    ],
    seq: [],
    cls: [] },
  { t: "Muerte durante el embarazo y al nacer",
    tip: "El duelo perinatal es real y muy desautorizado: «sois jóvenes, ya tendréis otro». Sobre ver y sostener al bebé, las revisiones no coinciden. La regla es ofrecer sin imponer: explicar, dar tiempo, guardar recuerdos y respetar el sí y el no. A los padres varones se les pregunta poco por lo suyo.",
    v: [
      "Duelo perinatal=Por una muerte en el embarazo, el parto o los primeros días",
      "Ofrecer sin imponer=Regla para ver, sostener o fotografiar al bebé",
      "Objetos de recuerdo=Huella, foto o pulsera que se ofrecen y pueden guardarse",
      "Kingdon et al. (2015)=21 de 23 estudios sugerían resultados positivos del contacto",
      "Sun et al. (2023)=Más ansiedad tras el contacto y, a la vez, más satisfacción",
      "Obst et al. (2020)=A los hombres se les pide apoyar y casi nadie les pregunta",
      "Embarazo tras una pérdida=Suele vivirse con más ansiedad",
      "«Ya tendréis otro»=Frase que niega al hijo que murió"
    ],
    g: [
      "El duelo perinatal suele estar ___.|desautorizado|celebrado|prohibido",
      "Ante el bebé fallecido, ni empujar ni ___.|impedir|ofrecer|informar",
      "En un embarazo posterior aumenta la ___.|ansiedad|indiferencia|memoria",
      "Los estudios sobre el contacto no asignaban al ___.|azar|médico|padre",
      "Si no quieren los recuerdos, se pregunta si se pueden ___.|guardar|vender|quemar"
    ],
    tf: [
      "Está demostrado que ver al bebé perjudica siempre.|F|Las revisiones no coinciden y no se sabe qué causa qué.",
      "Un nuevo embarazo es el tratamiento de esta pérdida.|F|No sustituye al hijo que murió y suele traer más ansiedad.",
      "Los padres varones describen que casi nadie les pregunta por lo suyo.|V",
      "Hay que poder cambiar de idea sobre ver al bebé.|V"
    ],
    q: [
      "El equipo pregunta qué hacer ante un bebé nacido muerto. ¿Qué recomiendas?|Informar, ofrecer y respetar|Que lo vean siempre|Que no lo vean nunca|La decisión es de los padres.",
      "Los padres rechazan la caja de recuerdos. ¿Qué haces?|Preguntar si se puede guardar|Insistir hasta que la cojan|Tirarla en ese momento|Algunos la piden más tarde.",
      "Embarazada tras una pérdida, llora en cada ecografía. ¿Qué ayuda?|Que el equipo conozca su historia|Decirle que no se ilusiona|Pedirle que lo cuente cada vez|Es miedo con memoria, no falta de ilusión.",
      "¿Qué halló Sun et al. (2023) sobre el contacto?|Más ansiedad y más satisfacción|Solo beneficios en todos los aspectos|Solo daño y mucho arrepentimiento|Los resultados no van en una sola dirección."
    ],
    inc: [
      "En la muerte perinatal conviene|Recomendar otro embarazo cuanto antes|Dar tiempo para decidir|Explicar qué van a ver|Otro hijo no sustituye al que ha muerto."
    ],
    seq: [
      "Ordena la actuación con los padres|Explicar qué van a ver>Ofrecer la posibilidad y dar tiempo>Ofrecer recuerdos>Respetar lo que decidan"
    ],
    cls: [] },
  { t: "Lo que ayuda a los padres",
    tip: "A los padres les ayuda oír el nombre de su hijo, recibir ofertas concretas, conocer a otros padres, tener un sitio para él y permiso para vivir. El sentido no se regala: se pregunta «¿hay algo que te ayude a seguir estos días?». Como en la historia de la percha, no hace falta acertar, sino preguntar.",
    v: [
      "Decir su nombre=Gesto que se agradece también después de un año",
      "Oferta concreta=«Mañana llevo la cena»",
      "Oferta vaga=«Llámame si necesitas algo»",
      "Grupo de padres=Da algo que un profesional no puede: alguien que ha estado ahí",
      "Un sitio para el hijo=Una vela, un torneo o un árbol",
      "Permiso para vivir=Reírse, tener otro hijo o no tenerlo",
      "Lichtenthal et al. (2019)=Estudio abierto de 16 sesiones centradas en el significado",
      "La percha de Leo=Ejemplo de preguntar a la familia antes de decidir"
    ],
    g: [
      "«Mañana llevo la cena» es una ayuda ___.|concreta|vaga|impuesta",
      "Seguir diciendo su ___ ayuda después de un año.|nombre|nota|edad",
      "El estudio de Lichtenthal no tenía grupo de ___.|comparación|padres|estudio",
      "Es mejor preguntar que ___ un sentido.|regalar|buscar|perder",
      "El colegio de Leo no tuvo que acertar, tuvo que ___.|preguntar|esperar|callar"
    ],
    tf: [
      "«Llámame si necesitas algo» es la oferta que más ayuda.|F|Pide a los padres el esfuerzo de llamar; es mejor concretar.",
      "Un estudio abierto demuestra que la terapia es eficaz.|F|Sin comparación es solo un primer paso.",
      "Otros padres en duelo pueden ofrecer algo que un profesional no puede.|V",
      "«El perro» es una respuesta válida a qué te ayuda a seguir.|V"
    ],
    q: [
      "¿Qué mensaje es más útil para unos padres?|«El martes recojo a los niños»|«Todo pasa por algo»|«Avisadme para lo que sea»|Es concreto y no pide nada.",
      "El colegio no sabe si retirar la percha del alumno muerto. ¿Qué hace?|Preguntar a la familia|Quitarla en vacaciones|No mencionarlo nunca|Ellos eligen cuándo y cómo.",
      "«Está en un lugar mejor», piensas decir. ¿Qué es preferible?|Preguntar qué le ayuda|Decirlo con más firmeza|Añadir que le hará fuerte|El sentido no se regala.",
      "¿Cómo valorar el estudio de Lichtenthal et al. (2019)?|Prometedor, sin comparación|Prueba definitiva|Resultado negativo|Se asoció a mejoras en un estudio abierto."
    ],
    inc: [
      "Cosas que ayudan a los padres|Evitar el nombre de su hijo|Una cena ya hecha|Un grupo de padres|Oír el nombre suele agradecerse."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de oferta es?|Concreta: mañana llevo la cena; recojo a los niños el martes|Vaga: avísame si necesitas algo; aquí estoy para lo que sea"
    ] }
] },
{ n: 12, t: "El duelo según la edad", cap: 4, pir: "alta", mods: [
  { t: "Qué entiende un niño de la muerte",
    tip: "La idea de muerte tiene piezas: irreversibilidad, cese de las funciones, universalidad y causalidad. La mayoría comprende las tres primeras entre los 5 y los 7 años. El duelo del niño va a ratos, como saltar en charcos, y por eso se ve menos. Las regresiones entran en lo esperable al principio.",
    v: [
      "Irreversibilidad=Entender que quien muere no vuelve",
      "Cese de las funciones=Entender que el cuerpo ya no siente ni actúa",
      "Universalidad=Entender que todos los seres vivos mueren",
      "Causalidad=Entender que se muere por motivos reales, no por un deseo",
      "Speece y Brent (1984)=Revisaron cómo adquieren los niños el concepto de muerte",
      "De 5 a 7 años=Franja en que la mayoría comprende las nociones básicas",
      "Duelo a ratos=Forma infantil de alternar pena y juego",
      "Regresión=Volver a conductas de una edad anterior, como mojar la cama"
    ],
    g: [
      "«¿Cuándo vuelve el abuelo?» muestra que falta la ___.|irreversibilidad|universalidad|causalidad",
      "La mayoría entiende las nociones básicas entre los ___ y los 7 años.|5|2|12",
      "El duelo infantil se compara con saltar en ___.|charcos|camas|trenes",
      "Volver a mojar la cama es una ___.|regresión|manía|etapa",
      "Creer que murió por un deseo propio es un fallo de ___.|causalidad|universalidad|memoria"
    ],
    tf: [
      "Si un niño juega después de llorar, es que no sufre.|F|Su duelo va a ratos.",
      "La edad en que se entiende la muerte es exacta e igual para todos.|F|Orienta; influyen la experiencia y cómo se hable en casa.",
      "Jugar a entierros puede ser normal al principio.|V",
      "Las piezas del concepto de muerte se aprenden por separado.|V"
    ],
    q: [
      "Eva, de 4 años, pregunta si su abuela tiene frío bajo tierra. ¿Qué pieza le falta?|El cese de las funciones|La universalidad|La irreversibilidad|Aún cree que el cuerpo siente.",
      "«Me enfadé con papá y por eso murió.» ¿Qué hay que aclarar?|La causalidad|La irreversibilidad|El cese de las funciones|Se muere por motivos reales, no por un enfado.",
      "«Yo no me voy a morir nunca, ¿verdad?» ¿Qué noción está en juego?|La universalidad|La causalidad|El cese de las funciones|Nos pasa a todos los seres vivos.",
      "Dos semanas tras la muerte de su abuelo, Iker tiene pesadillas y dolor de tripa. ¿Cómo lo lees?|Como algo esperable al principio|Como un trastorno ya instalado|Como una forma de mentir|Se acompaña y se observa cómo evoluciona."
    ],
    inc: [
      "Componentes del concepto de muerte|Negociación|Irreversibilidad|Universalidad|La negociación es una etapa de Kübler-Ross."
    ],
    seq: [],
    cls: [
      "¿Qué noción falta?|Irreversibilidad: «¿cuándo vuelve?»; le guarda un sitio en la mesa|Cese de funciones: «¿tendrá hambre?»; «¿nos oye?»|Causalidad: «murió porque me enfadé»; «fue por un mal pensamiento»"
    ] },
  { t: "Explicar, incluir, sostener",
    tip: "Explicar pronto, con la palabra «muerto» y una causa corta; incluir, dejándole elegir y con un adulto al lado; y sostener con rutinas. Cuenta mucho cómo está el adulto que cuida. Prevenir en general tiene un efecto pequeño (g = 0,18); tratar a quienes están mal funciona mejor.",
    v: [
      "Explicar=Decir pronto «ha muerto» con una causa corta",
      "Incluir=Contarle qué va a ver, dejarle elegir y acompañarlo",
      "Sostener=Mantener rutinas y poder llorar delante",
      "Adulto que cuida=Su bienestar influye mucho en cómo evoluciona el menor",
      "Family Bereavement Program=Programa con padres e hijos con beneficios a los seis años",
      "«Se ha dormido»=Eufemismo que puede dar miedo a dormir",
      "Hanauer et al. (2024)=Efecto pequeño de las intervenciones para menores",
      "Boelen et al. (2021)=Ensayo con 134 menores: ganó la terapia cognitivo-conductual"
    ],
    g: [
      "«Se ha dormido» puede dar miedo a ___.|dormir|comer|hablar",
      "Las ___ consuelan: la misma cena, el mismo cole.|rutinas|sorpresas|mudanzas",
      "En el funeral, el niño puede ___ si quiere ir.|elegir|obedecer|dirigir",
      "El ensayo de Boelen et al. (2021) incluía sesiones para los ___.|padres|vecinos|profesores",
      "Un menor de cada ___ mantenía una reacción intensa casi tres años después.|diez|dos|cien"
    ],
    tf: [
      "Un adulto no debe llorar nunca delante de un niño.|F|Puede hacerlo y explicarlo: «estoy triste y ahora hago la cena».",
      "Los niños deben ir obligatoriamente al funeral.|F|Se les explica, se les deja elegir y se les acompaña.",
      "Tratar a los menores que están mal funciona mejor que intervenir con todos.|V",
      "«Se ha ido de viaje» puede hacer que espere su vuelta.|V"
    ],
    q: [
      "¿Qué frase es mejor para un niño de 5 años?|«Ha muerto; su cuerpo ya no funciona»|«Se ha quedado dormido para siempre»|«Se ha ido a un viaje muy largo»|Las otras dos confunden y asustan.",
      "¿Cómo se prepara a una niña que quiere ir al funeral?|Un adulto la acompaña y le explica|Va sola con sus primos pequeños|Se le da una sorpresa al llegar|Así puede salir cuando lo necesite.",
      "Ocho meses después, Dani no disfruta de nada y cree que fue culpa suya. ¿Qué procede?|Consultar|Esperar dos años|No darle importancia|Son señales de que necesita valoración.",
      "¿Qué funcionó mejor en los menores con duelo prolongado?|Terapia cognitivo-conductual|Apoyo no directivo|Esperar sin intervenir|Nueve sesiones, con cinco para los padres."
    ],
    inc: [
      "Frases que confunden a un niño|«Ha muerto»|«Está dormido»|«Se ha ido de viaje»|La primera es clara y verdadera."
    ],
    seq: [
      "Ordena cómo incluir a un niño en el funeral|Explicarle qué va a ver>Dejarle elegir>Buscar un adulto que lo acompañe>Poder salir cuando quiera"
    ],
    cls: [] },
  { t: "Adolescentes",
    tip: "El adolescente entiende la muerte como un adulto, pero le llega cuando construye su identidad y busca separarse. Puede mostrarse con enfado, silencio o demasiada madurez. En Noruega, perder a un padre por causa externa se asoció a no terminar los estudios. Ayudan la conversación de lado, los amigos y un tutor que pregunte en primavera.",
    v: [
      "Conversación de lado=Hablar en el coche o cocinando, sin mirarse de frente",
      "«Ahora eres el hombre de la casa»=Frase que le quita la posibilidad de tener 15 años",
      "Madurez excesiva=Forma poco visible de expresar el duelo",
      "Burrell et al. (2020)=Registro noruego con 373.104 personas sobre estudios y pérdida",
      "Tutor que pacta entregas=Medida escolar sencilla y poco usada",
      "Dar opciones=«¿Prefieres ir mañana o el lunes?»",
      "Amigos=Apoyo que muchos adolescentes prefieren",
      "Plan del centro=Información única, lugar donde hablar y atención a los cercanos"
    ],
    g: [
      "Un adolescente entiende la muerte como un ___.|adulto|niño pequeño|anciano",
      "Con ellos funciona la conversación de ___.|lado|noche|pie",
      "El efecto escolar fue mayor en ___.|bachillerato|infantil|primaria",
      "Suelen preferir el apoyo de los ___.|amigos|médicos|abuelos",
      "Si muere un compañero, la información debe ser única y ___.|veraz|secreta|larga"
    ],
    tf: [
      "Un adolescente muy responsable tras la muerte de su padre no necesita atención.|F|La madurez excesiva también puede ser duelo.",
      "Hay que preguntar por alcohol, autolesiones y suicidio sin escandalizarse.|V",
      "Un adolescente que sale a todas horas no está de duelo.|F|El enfado, el silencio y las salidas pueden expresarlo.",
      "Un perfil abierto en redes puede ser su manera de recordar.|V"
    ],
    q: [
      "¿Qué puede hacer el instituto tras la muerte de la madre de Hugo?|Pactar entregas y seguirlo|Repetirle el curso|Evitar mencionarlo|La pérdida se asocia a dejar los estudios.",
      "Un tío dice: «Ahora te toca cuidar de todos». ¿Qué problema tiene?|Le carga un papel adulto|Le da demasiada libertad|Le habla de la muerte|Le quita la posibilidad de vivir su edad.",
      "¿Qué situación facilita que hable?|Un trayecto en coche|Una reunión con toda la familia|Un sermón en la mesa|De lado resulta menos intimidante.",
      "¿A qué se asoció en Noruega perder a un padre por causa externa?|A no terminar los estudios|A mejores notas finales|A ningún cambio escolar|Sobre todo en el bachillerato."
    ],
    inc: [
      "Ideas que ayudan con adolescentes|Prohibirle salir con amigos|Darle opciones|Respetar su manera de recordar|Los amigos suelen ser su mejor apoyo."
    ],
    seq: [],
    cls: [] },
  { t: "Personas mayores",
    tip: "La mayoría de los mayores se adapta, pero uno de cada seis viudos desarrollaba un duelo crónico. Complican las pérdidas seguidas, la soledad, la salud y los papeles repartidos. La edad no impide tratar: respondió el 70,5 % con la terapia específica. Ayudar no es hacerlo todo por ellos.",
    v: [
      "Uno de cada seis=Viudos mayores con duelo crónico en Ott et al. (2007)",
      "70,5 %=Mayores que respondieron a la terapia específica (Shear et al., 2014)",
      "32,0 %=Respuesta con la terapia interpersonal en el mismo ensayo",
      "Papeles repartidos=Perder a quien cocinaba o llevaba las cuentas",
      "Duelo y demencia=Se pueden confundir por la lentitud y los despistes",
      "Terapia de grupo=No fue inferior a la individual en mayores de 65",
      "«Están acostumbrados»=Prejuicio que deja sin atención a los mayores",
      "Devolverle el carro=Ayudar a Ramón a recuperar una tarea suya"
    ],
    g: [
      "La edad no es un motivo para no ___.|tratar|recordar|llorar",
      "Con la terapia específica respondió el ___ %.|70,5|32,0|14,8",
      "El formato de ___ no fue inferior al individual.|grupo|audio|pareja",
      "El duelo puede esconderse detrás de ___.|dolores|chistes|viajes",
      "Una persona en duelo puede parecer tener una ___.|demencia|fobia|adicción"
    ],
    tf: [
      "A los mayores el duelo les afecta poco porque están acostumbrados.|F|Uno de cada seis viudos desarrollaba un duelo crónico.",
      "Hacerlo todo por un viudo puede quitarle tareas que lo sostenían.|V",
      "Después de los 65 años la terapia no funciona.|F|La específica funcionó en mayores de 50 y el grupo, en mayores de 65.",
      "El duelo puede descompensar una enfermedad.|V"
    ],
    q: [
      "Ramón ya no sale: su hijo le hace la compra. ¿Qué propones?|Que vuelva a comprar él|Que el hijo haga todavía más|Que se mude a otra ciudad|Era una tarea suya que lo sacaba de casa.",
      "Una viuda de 79 años está lenta y olvidadiza desde hace dos meses. ¿Qué haces?|Evaluar sin precipitarse|Diagnosticar demencia|No darle importancia|El duelo puede parecerse a un deterioro cognitivo.",
      "¿Qué añade el grupo a un mayor en duelo?|Gente|Medicación|Un diagnóstico|Además, no resultó inferior a la terapia individual.",
      "¿Qué proporción de viudos mayores se adaptaba bien en Ott et al. (2007)?|Cinco de cada seis|Uno de cada seis|La mitad|Uno de cada seis desarrollaba un duelo crónico."
    ],
    inc: [
      "Factores que complican el duelo en la vejez|Haber vivido muchos años juntos|Pérdidas seguidas|Soledad|Los años compartidos no son por sí solos una complicación."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · Duelo patológico · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "La red: apoyos, palabras y ritos", cap: 5, pir: "media", mods: [
  { t: "El mapa de las relaciones",
    tip: "Tras una muerte, todas las relaciones se mueven de sitio. Dibujar un mapa con círculos según la cercanía de hoy permite preguntar quién escucha, quién hace cosas, con quién se descansa y quién deja peor. Nadie sirve para todo. En Australia, lo más usado fue la familia, los amigos y la funeraria.",
    v: [
      "Mapa de relaciones=Dibujo de las personas cercanas según la distancia sentida hoy",
      "Quien escucha=Persona con la que se puede hablar de la pérdida",
      "Quien hace cosas=Persona de recados, papeles o niños",
      "Quien da descanso=Persona con la que se olvida un rato el duelo",
      "Quien deja peor=Persona con la que conviene ajustar la distancia",
      "Lugar de quien murió=También se dibuja, y puede moverse con los meses",
      "Aoun et al. (2018)=Encuesta australiana a 678 personas sobre apoyos",
      "Apoyo informal=El de familia, amigos y funeraria; el más usado"
    ],
    g: [
      "En el mapa, los demás se colocan según lo cerca que se sientan ___.|hoy|antes|mañana",
      "Una misma persona rara vez sirve para ___.|todo|nada|escuchar",
      "El apoyo más usado fue el ___.|informal|profesional|religioso",
      "El vecino que arregla el grifo da apoyo ___.|práctico|emocional|médico",
      "Los servicios ___ fueron los menos usados.|profesionales|funerarios|familiares"
    ],
    tf: [
      "La persona que murió no debe aparecer en el mapa.|F|También tiene un lugar y dice mucho dónde se pone.",
      "Un amigo puede ser buenísimo para descansar y malo para escuchar.|V",
      "En la encuesta australiana, los profesionales fueron los más útiles.|F|Se juzgaron poco útiles con más frecuencia que otros.",
      "Tras una muerte, algunas personas sorprenden y otras decepcionan.|V"
    ],
    q: [
      "Sonia se queja de que su vecino le arregla cosas pero no habla. ¿Qué le ayuda a ver?|Que da apoyo práctico|Que no le importa|Que debe cambiarlo|Entender qué da cada uno evita decepciones.",
      "¿Con qué criterio se colocan las personas en el mapa?|La cercanía sentida hoy|El grado de parentesco|La distancia en kilómetros|Importa cómo lo siente la persona ahora.",
      "¿Qué pregunta busca el descanso?|¿Con quién te olvidas un rato?|¿Quién te ayuda con papeles?|¿Quién te deja peor?|Descansar del duelo también es una necesidad.",
      "¿Qué lección deja Aoun et al. (2018) a los profesionales?|Humildad y mejor formación|Que deben atender a todos|Que la familia estorba|El apoyo informal fue el más usado."
    ],
    inc: [
      "Preguntas del mapa de relaciones|¿Quién tuvo la culpa?|¿Quién escucha?|¿Quién te deja peor?|El mapa mira apoyos, no culpables."
    ],
    seq: [],
    cls: [
      "¿Qué apoyo da?|Emocional: escucha sin prisa; se queda a tu lado|Práctico: lleva a los niños; rellena los papeles"
    ] },
  { t: "Apoyos que sostienen un tiempo",
    tip: "Un objeto, una costumbre, una creencia o un perro pueden sostener como un bastón. Tres preguntas: ¿te permite hacer más o menos?, ¿puedes pasar un día sin él?, ¿te acerca a la gente o te aparta? Si ata, no se arranca: se añaden otros apoyos. El alcohol y los tranquilizantes alargados salen caros.",
    v: [
      "Apoyo que sostiene=Permite hacer más cosas y no aparta de los demás",
      "Apoyo que ata=Reduce la vida o aleja de la gente",
      "Bastón=Comparación para un apoyo que se usa un tiempo",
      "Apoyo caro=Alcohol, compras sin control o trabajo a todas horas",
      "Añadir otros apoyos=Lo que se hace en vez de arrancar el que ata",
      "Nota de voz=Ejemplo de objeto que puede consolar",
      "Programa que imita su voz=Apoyo digital nuevo, casi sin estudios en el duelo",
      "Broches de luto=Recuerdos antiguos hechos con pelo del fallecido"
    ],
    g: [
      "El apoyo que ata no se ___.|arranca|nota|comparte",
      "La primera pregunta es si permite hacer ___ cosas o menos.|más|raras|otras",
      "El alcohol quita dolor por la noche y lo devuelve por la ___.|mañana|ventana|boca",
      "Sobre los programas que imitan al fallecido apenas hay ___.|estudios|anuncios|usuarios",
      "Un ___ hay que sacarlo a pasear, llueva o no.|perro|jersey|anillo"
    ],
    tf: [
      "Guardar un jersey del fallecido es una conducta enferma.|F|Es un apoyo corriente si permite vivir.",
      "Los broches de luto muestran que guardar recuerdos no es nuevo.|V",
      "Si un objeto limita la vida, hay que quitárselo cuanto antes.|F|Se añaden otros apoyos y se ve si hace menos falta.",
      "Trabajar a todas horas puede ser un apoyo que sale caro.|V"
    ],
    q: [
      "Lucía duerme con la camiseta de su padre, trabaja y ve a sus amigos. ¿Qué es?|Un apoyo que sostiene|Un apoyo que ata|Un síntoma grave|No le quita vida ni relaciones.",
      "Jaime no viaja porque no puede dejar sola la ropa de su mujer. ¿Qué es?|Un apoyo que ata|Un apoyo que sostiene|Un rito propio|Le reduce la vida.",
      "Un hijo usa un programa que imita la voz de su madre. ¿Qué harías?|Preguntar qué efecto le hace|Prohibírselo por norma|Recomendarlo a todos|Apenas hay estudios; sirven las mismas tres preguntas.",
      "¿Cuál es un apoyo de costumbre?|El café de los domingos|Su anillo|La fe|Es un lugar y una hora que se repiten."
    ],
    inc: [
      "Preguntas para valorar un apoyo|¿Cuánto costó?|¿Te acerca a la gente?|¿Puedes pasar un día sin él?|El precio no dice si ayuda."
    ],
    seq: [],
    cls: [
      "¿Sostiene o ata?|Sostiene: un anillo que lleva al trabajo; el perro que le saca de casa|Ata: no viaja por no dejar un objeto; bebe cada noche para dormir"
    ] },
  { t: "Frases que ayudan y frases que pesan",
    tip: "A quienes habían perdido a alguien en un accidente les ayudó poder expresarse y estar con iguales; recordaban mal los consejos y las prisas. Casi todo lo que empieza por «al menos» sobra. Sirven frases sencillas, nombrar a la persona y seguir en la tercera semana. Lo que se hace pesa más que lo que se dice.",
    v: [
      "Lehman et al. (1986)=Entrevistaron a 94 personas tras un accidente de tráfico",
      "«Al menos…»=Comienzo típico de las frases que minimizan",
      "«No sé qué decirte»=Comienzo honesto que deja sitio al otro",
      "Apoyo de iguales=Contacto con quien ha vivido una pérdida parecida",
      "La tercera semana=Momento en que ya no llama nadie y estar vale mucho",
      "Reparar una metedura de pata=Reconocerla y pedir perdón con sencillez",
      "Consejos y prisas=Lo que peor se recordaba del apoyo recibido",
      "Recuerdo compartido=«Me acuerdo de cuando nos hizo reír en la playa»"
    ],
    g: [
      "Casi todo lo que empieza por «al ___» sobra.|menos|fin|lado",
      "Lo que se ___ pesa más que lo que se dice.|hace|piensa|compra",
      "Las frases que minimizan intentan reducir el dolor de quien ___.|escucha|muere|escribe",
      "Ayudaba estar con personas que habían pasado por lo ___.|mismo|peor|mejor",
      "También dolía la ___ de quien se esperaba que estuviera.|ausencia|visita|risa"
    ],
    tf: [
      "Hay que encontrar las palabras exactas para consolar.|F|No hay palabras que quiten la pena; basta con estar.",
      "Una metedura de pata se puede arreglar pidiendo perdón.|V",
      "Los consejos fueron lo mejor valorado por las personas en duelo.|F|Se recordaban mal, igual que las prisas.",
      "Un mensaje el día de su cumpleaños puede ayudar.|V"
    ],
    q: [
      "¿Qué frase minimiza la pérdida?|«Al menos tuvo una vida larga»|«Lo siento mucho»|«Me quedo contigo»|Discute el dolor en vez de acompañarlo.",
      "Quieres ayudar y no sabes qué decir. ¿Qué haces?|Ir con una cena hecha|Esperar a tener la frase|Mandarle un libro de consejos|El gesto concreto suele ayudar más que el discurso.",
      "Dijiste «ya era mayor» y notaste que dolió. ¿Qué haces?|Reconocerlo y disculparte|Repetirlo más despacio|Dejar de llamar|Se puede reparar con sencillez.",
      "¿Qué ayudaba en el estudio de 1986?|Poder expresarse|Recibir consejos|Que les animaran a salir|También estar con personas con una pérdida parecida."
    ],
    inc: [
      "Frases que dejan sitio|«Tienes que ser fuerte»|«No sé qué decirte»|«Me acuerdo mucho de ella»|La primera da una orden."
    ],
    seq: [],
    cls: [
      "¿Ayuda o pesa?|Ayuda: «me quedo un rato contigo»; «hoy haría 50 años»|Pesa: «al menos no sufrió»; «tienes que animarte»"
    ] },
  { t: "Para qué sirven los ritos",
    tip: "Un rito marca un antes y un después, junta a la gente y dice qué hacer. En experimentos redujo la pena, en parte al devolver control. En un seguimiento de tres años, los funerales se valoraban, pero no se asociaban con el duelo posterior. Elegido, consuela; impuesto, puede sobrar.",
    v: [
      "Rito=Gesto que marca un antes y un después y reúne a la gente",
      "Norton y Gino (2014)=Los rituales se asociaron a menos pena y más control",
      "Mitima-Verloop et al. (2021)=Funerales valorados, sin relación con el duelo posterior",
      "Burrell y Selman (2022)=Revisión sobre funerales con resultados divididos",
      "Sensación de control=Parte de lo que devuelve un ritual",
      "Rito propio=Mensaje, objeto o gesto, personas y final elegidos",
      "Dar forma a la despedida=Lo que aparecía como importante en los relatos",
      "Limonero con los nietos=Ejemplo de rito completo y sencillo"
    ],
    g: [
      "El ritual alivia en parte porque devuelve sensación de ___.|control|sueño|culpa",
      "Un rito elegido puede consolar y uno ___ puede sobrar.|impuesto|breve|antiguo",
      "Perderse el ___ no condena a un mal duelo.|funeral|trabajo|verano",
      "En el seguimiento holandés, los ritos se ___ mucho.|valoraban|temían|cobraban",
      "Para crear un rito se decide también cómo ___.|termina|cuesta|suena"
    ],
    tf: [
      "Participar en el funeral previene el duelo prolongado.|F|Los estudios no son concluyentes.",
      "Un rito puede hacerse meses después.|V",
      "Los rituales solo alivian a quienes creen en ellos.|F|El efecto aparecía también en quienes no creían en ellos.",
      "Poder dar forma a la despedida era importante en los relatos.|V"
    ],
    q: [
      "Iván no llegó al entierro de su abuela y cree que nunca lo superará. ¿Qué le dices?|Que puede despedirse más tarde|Que tendrá un duelo patológico|Que no hacía falta ir|Se puede hacer algo propio en otro momento.",
      "¿Qué hallaron Mitima-Verloop et al. (2021)?|Se valoraban sin cambiar el duelo|Evitaban el duelo prolongado|Empeoraban mucho la pena|Que consuele no significa que cambie la evolución.",
      "Una familia quiere crear un rito. ¿Qué pregunta es útil?|¿Qué queréis decir?|¿Cuánto durará el duelo?|¿Quién no lloró?|Después vienen el gesto, las personas y el final.",
      "¿Por qué aliviaban los rituales en los experimentos?|Por la sensación de control|Por hacer olvidar|Por su larga duración|En parte devolvían control tras la pérdida."
    ],
    inc: [
      "Sobre los ritos|Sin funeral no hay duelo posible|Reúnen a la gente|Pueden inventarse|Se puede estar de duelo sin funeral y crear un rito después."
    ],
    seq: [
      "Ordena las decisiones para crear un rito|Qué se quiere decir>Con qué objeto o gesto>Quién estará>Cómo termina"
    ],
    cls: [] }
] },
{ n: 14, t: "La culpa y la carta", cap: 5, pir: "media", mods: [
  { t: "Las caras de la culpa",
    tip: "No toda culpa pesa igual. La autoacusación («fue culpa mía») se asoció a un duelo más intenso; el arrepentimiento («ojalá lo hubiera hecho de otra manera»), no. A veces la culpa protege de algo peor, la falta de control, o es una forma de fidelidad. Quitarla de golpe deja un hueco.",
    v: [
      "Autoacusación=«Fue culpa mía»; se asocia a un duelo más intenso y lento",
      "Arrepentimiento=Desear haber actuado de otra manera; sin esa asociación",
      "Culpa del superviviente=Malestar por seguir vivo cuando otro ha muerto",
      "Stroebe et al. (2014)=Seguimiento de 60 viudos que separó autoacusación y arrepentimiento",
      "Li et al. (2014)=Revisión de 43 estudios sobre la culpa en el duelo",
      "Culpa como control=«Si fue culpa mía, el mundo tiene una lógica»",
      "Culpa como fidelidad=«Es lo último que me une a él»",
      "Asuntos pendientes=Lo que quedó sin decir o resolver"
    ],
    g: [
      "«Fue culpa mía» es una ___.|autoacusación|tarea|evitación",
      "El ___ no se asoció a más duelo ni depresión.|arrepentimiento|consumo|aislamiento",
      "«Estoy vivo y él no» es culpa del ___.|superviviente|culpable|médico",
      "La culpa puede dar una falsa sensación de ___.|control|sueño|libertad",
      "El estudio de 2014 siguió a 60 personas durante ___ años.|dos|diez|veinte"
    ],
    tf: [
      "Arrepentirse de algo equivale a declararse culpable.|F|Se puede lamentar algo sin condenarse.",
      "La culpa puede ser una manera de seguir unido.|V",
      "Autoacusación y arrepentimiento se asociaban por igual al duelo.|F|Solo la autoacusación se asoció a más duelo.",
      "El nivel de culpa predecía síntomas un año después en otro estudio.|V"
    ],
    q: [
      "«Ojalá le hubiera dicho que lo quería.» ¿Qué es?|Arrepentimiento|Autoacusación|Culpa del superviviente|Lamenta algo sin declararse causante.",
      "«Si fue culpa mía, al menos tiene una explicación.» ¿Qué función cumple?|Mantener el control|Olvidar la muerte|Buscar apoyo|Aceptar que no se podía hacer nada asusta más.",
      "Viajaban cuatro y solo vive Noa: «No merezco estar aquí». ¿Qué tipo de culpa es?|Del superviviente|Por un asunto pendiente|Por alivio|Malestar por seguir viva cuando otros han muerto.",
      "¿Por qué no conviene quitar la culpa de golpe?|Deja un hueco|Siempre es justa|Cura el duelo|Puede estar cumpliendo una función."
    ],
    inc: [
      "Sobre la culpa en el duelo|Toda culpa pesa lo mismo|Puede proteger de la falta de control|La autoacusación se asocia a más duelo|Arrepentimiento y autoacusación no pesan igual."
    ],
    seq: [],
    cls: [
      "¿Autoacusación o arrepentimiento?|Autoacusación: «lo maté yo»; «fue culpa mía»|Arrepentimiento: «ojalá lo hubiera llamado»; «me habría gustado despedirme»"
    ] },
  { t: "Trabajar la culpa paso a paso",
    tip: "Discutir la culpa suele callarla. Funciona mejor escucharla entera, separar hechos y conclusiones, volver a lo que se sabía entonces y repartir la responsabilidad en una tarta, con el trozo propio al final. Si queda algo real, no se tapa: se habla de reparar.",
    v: [
      "Escuchar la acusación=Primer paso: «¿de qué te acusas exactamente?»",
      "Hecho=«No cogí el teléfono a las seis»",
      "Conclusión=«Lo dejé morir»",
      "Volver a aquel momento=Recordar qué se sabía y se pretendía entonces",
      "Tarta de responsabilidad=Reparte lo que influyó y deja lo propio para el final",
      "Reparar=Qué hacer cuando queda una responsabilidad real",
      "«¿Qué te diría él?»=Pregunta útil solo si la relación fue buena",
      "Consuelo rápido=Decir «no tienes ninguna culpa» sin escuchar"
    ],
    g: [
      "En la tarta, el trozo propio se dibuja al ___.|final|principio|centro",
      "Separar hechos de ___ aclara la acusación.|conclusiones|recuerdos|nombres",
      "Volver a aquel momento corrige el sesgo ___.|retrospectivo|social|visual",
      "Si hay una responsabilidad real, se habla de ___.|reparar|olvidar|callar",
      "Contradecir la culpa suele hacer que la persona se ___.|calle|cure|ría"
    ],
    tf: [
      "Lo mejor es convencer a la persona de que no tiene culpa.|F|Discutir suele hacer que se calle; es mejor examinarla.",
      "Si hubo un descuido real, no conviene taparlo.|V",
      "La pregunta «¿qué te diría él?» sirve con cualquier relación.|F|Con un padre maltratador puede hacer daño.",
      "La tarta incluye el azar y la enfermedad.|V"
    ],
    q: [
      "Sara no fue la última tarde tras 41 seguidas: «Lo abandoné». ¿Qué pregunta ayuda?|¿Qué pensabas aquella tarde?|¿Por qué no fuiste?|¿Cómo puedes decir eso?|Le devuelve lo que sabía y quería entonces.",
      "Hugo conducía distraído y murió su amigo. ¿Qué es adecuado?|Examinar los hechos y la reparación|Asegurarle que no tuvo nada que ver|Evitar el tema durante un año|Negar lo real impide trabajarlo.",
      "«Lo dejé morir» es…|una conclusión|un hecho|una reparación|El hecho sería, por ejemplo, no haber cogido una llamada.",
      "¿Por qué se dibuja el trozo propio al final?|Para ver antes lo demás|Para que salga mayor|Para olvidarlo|Así aparecen los otros factores."
    ],
    inc: [
      "Pasos para trabajar la culpa|Contradecirla enseguida|Separar hechos y conclusiones|Repartir la responsabilidad|Contradecirla suele cerrar la conversación."
    ],
    seq: [
      "Ordena el trabajo con la culpa|Escuchar la acusación entera>Separar hechos y conclusiones>Volver a aquel momento>Repartir la responsabilidad>Mirar si queda algo que reparar"
    ],
    cls: [
      "¿Hecho o conclusión?|Hecho: «no fui el martes»; «llamé a las ocho»|Conclusión: «soy mala hija»; «lo dejé morir»"
    ] },
  { t: "Escribir a quien murió",
    tip: "La carta de integración no busca despedirse para siempre, sino colocar la pérdida en la propia historia. Escribir sin guía no mejoró el duelo reciente; escribir con una dirección, sí redujo síntomas. Dentro de una terapia es un componente habitual, pero no se sabe cuánto aporta sola.",
    v: [
      "Carta de integración=Escrito a quien murió para colocar la pérdida en la propia historia",
      "Escritura dirigida=Escribir con una pregunta o meta; mejores resultados que la libre",
      "Stroebe et al. (2002)=Escribir sin guía no mejoró el duelo reciente",
      "Lichtenthal y Cruess (2010)=Escritura dirigida útil en 68 universitarios",
      "Larsen (2024)=Autor que describe para qué puede servir la carta",
      "Kentish-Barnes et al. (2017)=La carta de condolencia de la UCI no alivió el duelo",
      "Acercarse a lo evitado=Una de las funciones de la carta",
      "Mantener el vínculo=Otra función: seguir unido de otra manera"
    ],
    g: [
      "La carta busca ___ la pérdida en la propia historia.|colocar|borrar|medir",
      "La escritura funcionó mejor cuando tenía una ___.|dirección|firma|rima",
      "La carta de la UCI se asoció a ___ síntomas a los seis meses.|más|menos|iguales",
      "No se ha aislado cuánto aporta la carta ___.|sola|larga|antigua",
      "La carta puede tratar asuntos ___.|pendientes|fiscales|ajenos"
    ],
    tf: [
      "El objetivo de la carta es despedirse para siempre.|F|Busca colocar la pérdida en la propia historia.",
      "Escribir con una guía dio mejores resultados que escribir sin más.|V",
      "Un gesto amable siempre ayuda a las familias.|F|La carta de condolencia de la UCI se asoció a más síntomas.",
      "Las tareas de escritura forman parte de terapias eficaces.|V"
    ],
    q: [
      "Una amiga recién viuda pregunta si escribir un diario la curará. ¿Qué dice la evidencia?|Sin guía no mejoró el duelo|Cura en tres meses|Siempre empeora|El ensayo con duelo reciente no halló mejoría.",
      "¿Qué tenían en común los escritos que ayudaron en 2010?|Buscaban sentido o beneficio|Eran muy largos|Se quemaban al acabar|Era una escritura dirigida.",
      "¿Qué enseña el ensayo francés de la UCI?|Que hay que probar los gestos|Que escribir es dañino siempre|Que los médicos no deben hablar|Una idea razonable también se pone a prueba.",
      "¿Cuál es una función de la carta?|Decir lo que no se dijo|Demostrar que ya se superó|Cerrar el vínculo del todo|También acerca a lo que se evita y ordena el relato."
    ],
    inc: [
      "Sobre la carta a quien murió|Su eficacia por sí sola está demostrada|Puede mantener el vínculo|Ayuda a ordenar el relato|No se ha aislado cuánto aporta sola."
    ],
    seq: [],
    cls: [] },
  { t: "Preparar, leer y cerrar la carta",
    tip: "Antes de la carta, la persona debe poder calmarse y no estar en crisis. Se acuerda dónde, 20 o 30 minutos y qué hará después. Nadie corrige el estilo y el destino lo elige quien escribe. No conviene si no quiere, si alimenta la rumiación o si obliga a perdonar un maltrato.",
    v: [
      "Antes de la carta=Saber calmarse, no estar en crisis y acordar tiempo y lugar",
      "20 o 30 minutos=Tiempo que se acuerda para escribir",
      "«Lo que no llegué a decirte es…»=Frase para empezar a escribir",
      "Respuesta imaginada=Segunda carta; solo si el vínculo fue seguro",
      "Destino de la carta=Guardarla, enterrarla o leerla; lo decide quien escribe",
      "Silla vacía=Alternativa hablada a la carta",
      "No corregir el estilo=Actitud de quien escucha la lectura",
      "Obligación de perdonar=Motivo para no proponer la carta tras un maltrato"
    ],
    g: [
      "El ___ de la carta lo decide quien la escribe.|destino|título|precio",
      "Quemar la carta no es ___.|obligatorio|posible|barato",
      "Quien escucha no analiza el ___.|estilo|silencio|llanto",
      "La respuesta imaginada se propone si el vínculo fue ___.|seguro|breve|lejano",
      "Estar peor unas ___ después es esperable.|horas|décadas|semanas"
    ],
    tf: [
      "Quemar la carta es lo más terapéutico.|F|No es obligatorio ni mejor; decide quien escribe.",
      "Se puede grabar un audio en lugar de escribir.|V",
      "La carta conviene en plena crisis suicida.|F|Primero va la seguridad.",
      "Antes de escribir se acuerda qué se hará después.|V"
    ],
    q: [
      "Rosa sufrió maltrato de su padre y teme que la carta la obligue a perdonar. ¿Qué haces?|No la propongo así|Insisto en que perdone|Le doy una plantilla de gratitud|El perdón solo se escribe si es verdad.",
      "¿Qué preguntas tras la lectura?|¿Qué frase te ha costado más?|¿Por qué escribes tan corto?|¿Ya te has despedido del todo?|No se analiza el estilo ni se exige un cierre.",
      "Tres días después de la carta, Abel sigue peor. ¿Qué toca?|Revisar el plan|Escribir otra enseguida|No darle importancia|Unas horas son esperables; varios días, no.",
      "Una paciente prefiere no escribir. ¿Qué alternativa hay?|Hablar a una silla vacía|Dejar la terapia|Copiar una carta ajena|También puede grabar un audio o dibujar."
    ],
    inc: [
      "Cuándo no conviene la carta|Cuando quedaron cosas sin decir|Cuando alimenta la rumiación|Cuando la persona no quiere|Lo que quedó sin decir es un motivo para escribirla."
    ],
    seq: [
      "Ordena el trabajo con la carta|Explicar para qué sirve>Acordar lugar y tiempo>Escribirla>Leerla si quiere>Decidir su destino"
    ],
    cls: [] }
] },
{ n: 15, t: "Qué tratamientos funcionan", cap: 5, pir: "alta", mods: [
  { t: "No todo duelo necesita terapia",
    tip: "Intervenir con cualquier persona en duelo tuvo poco efecto y no se mantuvo; con dificultades marcadas, los resultados se parecían a los de otras psicoterapias. A las seis semanas se escucha, se informa, se revisan riesgos y se da otra cita. Una depresión grave o el riesgo de suicidio se tratan sin esperar.",
    v: [
      "Prevención universal=Intervenir con todos los dolientes; efecto escaso",
      "Dificultades marcadas=Situación en la que la terapia sí da buenos resultados",
      "Currier et al. (2008)=Revisión: poco efecto con cualquiera, mejor con quien está mal",
      "Wittouck et al. (2011)=Revisión: prevenir en general no parece eficaz, tratar sí",
      "Nueva cita=Lo que evita cerrar la puerta a quien pide ayuda pronto",
      "No esperar=Ante depresión grave, riesgo de suicidio o estrés postraumático",
      "Escalera de ayuda=Más o menos apoyo según lo que le pasa a cada uno",
      "Activar la red=Movilizar a familia y amigos antes de una terapia"
    ],
    g: [
      "Prevenir en general no parece eficaz; ___ sí.|tratar|callar|esperar",
      "El efecto de intervenir con cualquiera no se ___.|mantenía|medía|explicaba",
      "A las seis semanas no se cierra la ___.|puerta|herida|historia",
      "El riesgo de suicidio se trata sin ___.|esperar|preguntar|ayuda",
      "Los resultados mejoran cuando hay ___ marcadas.|dificultades|fechas|rutinas"
    ],
    tf: [
      "Toda persona en duelo debería recibir terapia.|F|Con cualquiera el efecto es pequeño y no se mantiene.",
      "Una depresión grave tras una muerte se trata sin esperar meses.|V",
      "A quien viene a las seis semanas hay que decirle que vuelva al año.|F|Se le escucha, informa, revisa y cita de nuevo.",
      "La ayuda se ajusta a lo que le pasa a cada persona.|V"
    ],
    q: [
      "Olga, a las seis semanas, está triste pero funciona y tiene apoyos. ¿Qué le ofreces?|Información y seguimiento|Dieciséis sesiones de terapia|Un antidepresivo|Su reacción es esperable.",
      "Bruno, a las seis semanas, tiene un plan de suicidio. ¿Qué haces?|Atención urgente|Esperar a los seis meses|Darle un folleto|La seguridad no espera al plazo del duelo.",
      "Un ayuntamiento quiere dar terapia a todos los viudos. ¿Qué le sugieres?|Detectar y tratar a quien lo necesita|Ampliarlo también a los vecinos|Cancelar cualquier tipo de apoyo|Las revisiones apoyan tratar, no intervenir con todos.",
      "¿Qué concluyeron las dos revisiones?|Tratar funciona; prevenir con todos, apenas|Prevenir con todos es lo más eficaz|Ninguna terapia sirve en el duelo|Coinciden Currier et al. y Wittouck et al."
    ],
    inc: [
      "Ante una petición de ayuda a las seis semanas|Negarse a atender|Revisar los riesgos|Activar la red|Se atiende siempre, aunque no haga falta terapia."
    ],
    seq: [],
    cls: [] },
  { t: "Las terapias con más pruebas",
    tip: "La terapia cognitivo-conductual centrada en el duelo es la que tiene más pruebas: g = 0,65 al terminar en 22 estudios. Combina información, exposición, trabajo con creencias, actividades y vínculo. Añadir exposición redujo el duelo prolongado del 37,9 al 14,8 %. En 2025, una terapia centrada en el presente dio resultados parecidos en el duelo al año.",
    v: [
      "TCC centrada en el duelo=Exposición, trabajo con creencias y recuperación de actividades",
      "Terapia de duelo prolongado=Protocolo de Katherine Shear, de 16 sesiones",
      "Exposición en imaginación=Contar la muerte en presente, con ayuda",
      "Terapia centrada en el presente=Aborda los problemas actuales sin trabajar la muerte",
      "Efecto de 0,65=Tamaño medio sobre el duelo al terminar (Komischke-Konnerup et al., 2024)",
      "Bryant et al. (2014)=Ensayo que probó añadir exposición a la terapia de grupo",
      "Rosner et al. (2025)=Ensayo alemán: dos terapias sin clara diferencia en el duelo al año",
      "Ahluwalia et al. (2026)=Revisión de 169 ensayos sobre intervenciones en el duelo"
    ],
    g: [
      "La terapia con más pruebas es la ___.|cognitivo-conductual|farmacológica|grupal libre",
      "El protocolo de Shear tiene ___ sesiones.|16|5|40",
      "Con exposición, cumplía criterios el ___ % en el seguimiento.|14,8|37,9|70,5",
      "La solidez de las pruebas de la psicoterapia individual se calificó de ___.|moderada|nula|perfecta",
      "Convenía empezar por la ___ y no por los pensamientos.|exposición|medicación|carta"
    ],
    tf: [
      "Exposición significa obligar a recordar.|F|Se hace con ayuda, preparación y cierre.",
      "La terapia específica superó a otras opciones en los ensayos de Shear.|V",
      "El ensayo alemán demostró que centrarse en el presente daña.|F|No se diferenció con claridad en el duelo al año.",
      "Los autores del metaanálisis de 2024 pidieron cautela.|V"
    ],
    q: [
      "¿Cuál es el tratamiento de elección del duelo prolongado?|Psicoterapia específica|Citalopram|Diazepam|La cognitivo-conductual tiene las mejores pruebas.",
      "Un paciente no quiere hablar de la muerte. ¿Qué aporta Rosner et al. (2025)?|Hay otra opción razonable|No se le puede ayudar|Debe exponerse o irse|La centrada en el presente dio un duelo parecido al año.",
      "¿Qué añadió el ensayo de Bryant et al. (2014)?|Sesiones para revivir la muerte|Un fármaco para dormir|Llamadas de un voluntario|La proporción con duelo prolongado fue menor.",
      "¿En qué fue mejor la terapia centrada en el duelo en el ensayo alemán?|En depresión y malestar|En los síntomas de duelo al año|En nada|En el duelo al año no hubo una diferencia clara."
    ],
    inc: [
      "Ingredientes de las terapias con pruebas|Prohibir las fotos|Exposición|Recuperar actividades|Los recuerdos forman parte del trabajo con el vínculo."
    ],
    seq: [],
    cls: [
      "¿Qué ingrediente es?|Exposición: contar la muerte en presente; volver al hospital|Creencias: revisar «si me río lo traiciono»; examinar la culpa|Actividades: retomar el coro; fijar una meta"
    ] },
  { t: "Fármacos, EMDR, grupos e internet",
    tip: "El citalopram no mejoró el duelo más que el placebo; añadido a la terapia, redujo la depresión. El diazepam ni ayudó ni empeoró. El EMDR tiene sentido ante imágenes traumáticas, con pocos ensayos. El mindfulness ayudó menos que la terapia cognitivo-conductual. Internet acerca, pero muchos abandonan sin apoyo.",
    v: [
      "Citalopram en el duelo=No mejora el duelo; ayuda con la depresión asociada",
      "Diazepam=En un ensayo de 30 personas, ni ayudó ni empeoró",
      "Naltrexona=Fármaco propuesto, sin resultados localizados",
      "EMDR en el duelo=Opción ante imágenes traumáticas; pocos ensayos",
      "Mindfulness=Ayudó menos que la terapia cognitivo-conductual a los seis meses",
      "Ayuda mutua=Grupo de iguales; compañía, no tratamiento",
      "Tur et al. (2025)=Programa por internet en español con muchos abandonos",
      "Riesgo de los tranquilizantes=Dependencia y, en mayores, caídas"
    ],
    g: [
      "No hay ningún ___ aprobado para el duelo prolongado.|fármaco|grupo|manual",
      "El citalopram ayudó con los síntomas ___.|depresivos|de duelo|de trauma",
      "Alargar los tranquilizantes añade riesgo de ___.|dependencia|olvido|herencia",
      "En el programa en español sin terapeuta abandonó la ___.|mitad|décima parte|totalidad",
      "El EMDR puede tener sentido ante imágenes ___.|traumáticas|felices|borrosas"
    ],
    tf: [
      "El citalopram trata el duelo prolongado mejor que el placebo.|F|No lo superó; redujo la depresión al añadirlo a la terapia.",
      "Un grupo de ayuda mutua es una terapia estructurada.|F|Da compañía de iguales, no tratamiento.",
      "Los programas por internet pueden llegar a quien vive lejos.|V",
      "Hay pocos ensayos de EMDR en el duelo prolongado.|V"
    ],
    q: [
      "Marcos tiene duelo prolongado y una depresión grave. ¿Qué sitio tiene el antidepresivo?|Tratar la depresión|Sustituir la terapia del duelo|Ninguno en ningún caso|El duelo se aborda con psicoterapia.",
      "«Dadle algo para el entierro», pide la familia. ¿Qué es correcto?|Es una decisión médica puntual|Conviene tomarlo varios meses|Cura el duelo desde el principio|Alargarlo añade riesgos.",
      "¿Cuándo pensar en EMDR?|Si vuelve la escena de la muerte|Si solo hay pena|Si faltan papeles|Se dirige a las imágenes traumáticas.",
      "¿Qué enseñan los abandonos en internet?|Que alguien tiene que preguntar|Que la pantalla siempre daña|Que el duelo se cura solo|Con videollamada abandonó un tercio; sin ella, la mitad."
    ],
    inc: [
      "Sobre los fármacos en el duelo|La naltrexona está aprobada para tratarlo|El citalopram no superó al placebo|El diazepam no mejoró el duelo|Solo se ha localizado el protocolo de un ensayo."
    ],
    seq: [],
    cls: [
      "¿Para qué sirve según las pruebas?|Duelo prolongado: terapia cognitivo-conductual; protocolo de Shear|Depresión asociada: citalopram con terapia|Compañía: grupo de ayuda mutua"
    ] },
  { t: "Catorce paradas para orientarse",
    tip: "Las catorce paradas son una propuesta didáctica de SAIMAP, sin orden obligatorio y sin validar como conjunto. Se agrupan en cuatro: poner suelo, mirar la pérdida, ordenar lo pendiente y seguir. Se pregunta por cuáles ha pasado, cuál teme y cuál le apetece. La que más evita suele indicar por dónde seguir.",
    v: [
      "Catorce paradas=Itinerario didáctico sin orden fijo ni validación como conjunto",
      "Poner suelo=Cuidar lo básico, saber qué es un duelo y elegir acompañantes",
      "Mirar la pérdida=Decirlo, contarlo, nombrar lo que se siente y volver a un lugar",
      "Ordenar lo pendiente=Culpa, carta y recordar a la persona entera",
      "Seguir=Objetos, actividad, lugar para el vínculo y fechas",
      "La persona entera=Recordarla con sus virtudes y sus defectos",
      "Idealizar=Homenaje que a veces impide el duelo",
      "Objetos sin fecha=Se decide sobre ellos sin plazo impuesto"
    ],
    g: [
      "Las paradas son un mapa y no un ___.|horario|dibujo|viaje",
      "La parada que más se ___ suele indicar por dónde seguir.|evita|repite|olvida",
      "«Cuidar lo básico» pertenece a poner ___.|suelo|nombre|fin",
      "Recordar también sus defectos ayuda a no ___.|idealizar|escribir|dormir",
      "Las paradas ___ se han probado como conjunto.|no|ya|siempre"
    ],
    tf: [
      "Las catorce paradas son etapas por las que hay que pasar.|F|Se pueden saltar, repetir o visitar al revés.",
      "La persona suele descubrir que ha hecho más de lo que creía.|V",
      "El itinerario está validado en ensayos clínicos.|F|Reúne piezas estudiadas, pero no se ha probado junto.",
      "Prepararse para las fechas es una de las paradas finales.|V"
    ],
    q: [
      "¿Cómo se usa la lista de paradas?|Preguntando cuáles ha hecho|Una por semana en orden|Como examen final|También cuál teme y cuál le apetece.",
      "Irene solo habla de las virtudes de su marido y está bloqueada. ¿Qué parada puede ayudar?|Recordar a la persona entera|Cuidar lo básico|Decidir sobre los objetos|Idealizar puede impedir el duelo.",
      "«¿Cuándo tengo que vaciar el armario?» ¿Qué respondes?|Cuando decidas; no hay fecha|Antes de un mes|Nunca|La decisión sobre los objetos no tiene plazo.",
      "¿A qué grupo pertenece «volver a un lugar evitado»?|Mirar la pérdida|Poner suelo|Seguir|Se hace en pasos pequeños."
    ],
    inc: [
      "Paradas del grupo «Poner suelo»|Escribir la carta|Cuidar lo básico|Elegir acompañantes|La carta está en «Ordenar lo pendiente»."
    ],
    seq: [],
    cls: [
      "¿En qué grupo está la parada?|Poner suelo: dormir y comer; elegir acompañantes|Mirar la pérdida: contar cómo fue; volver a un lugar evitado|Ordenar lo pendiente: examinar la culpa; escribir la carta"
    ] }
] },
{ n: 16, t: "Un programa sesión a sesión", cap: 5, pir: "media", mods: [
  { t: "Antes de empezar",
    tip: "El programa es un ejemplo de doce sesiones, sin evaluar como conjunto. Antes se comprueba la seguridad: riesgo de suicidio, consumo grave, psicosis o manía, violencia en casa o un trauma que bloquea. Cada sesión cierra con calma. Se mide en la 1, la 6 y la 12, con un termómetro doble cada semana.",
    v: [
      "Programa de ejemplo=Doce sesiones con componentes estudiados, sin validar como conjunto",
      "Cierre de la sesión=Tiempo reservado para volver a la calma antes de salir",
      "Termómetro doble=De 0 a 10: cuánto pesa la pena y cuánto se ha vivido aparte",
      "Riesgo de suicidio alto=Motivo para trabajar antes la seguridad",
      "Motivos para esperar=Consumo grave, psicosis, manía o violencia actual",
      "Sesiones 1, 6 y 12=Momentos en que se pasa el cuestionario de duelo",
      "60 a 90 minutos=Duración de cada sesión semanal",
      "Destinatarios=Adultos con un duelo que no avanza y con deterioro claro"
    ],
    g: [
      "Ninguna técnica va antes que la ___.|seguridad|tarea|foto",
      "El ___ de la sesión no se negocia.|cierre|horario|precio",
      "El programa tiene ___ sesiones.|doce|cinco|treinta",
      "La segunda pregunta del termómetro es cuánto has ___.|vivido|dormido|llorado",
      "Este programa no sustituye a la formación ___.|supervisada|escolar|militar"
    ],
    tf: [
      "El programa está validado como conjunto.|F|Usa componentes estudiados, pero no se ha evaluado junto.",
      "Se puede terminar la sesión en mitad de la escena más dura.|F|Siempre se reserva un cierre con calma.",
      "El consumo grave de alcohol puede obligar a hacer otra cosa antes.|V",
      "El programa se dirige, por lo general, a duelos de más de 6 o 12 meses.|V"
    ],
    q: [
      "Un paciente con duelo prolongado vive con una pareja que le pega. ¿Qué va antes?|Abordar la violencia actual|Empezar la exposición|Escribir la carta|La seguridad es lo primero.",
      "¿Para qué sirve la segunda pregunta del termómetro?|Ver si hay vida aparte de la pena|Medir la culpa|Diagnosticar depresión|Importa tanto como la primera.",
      "¿Cuándo se repite el cuestionario?|En las sesiones 6 y 12|Cada día|Solo al año|La primera vez es en la sesión 1.",
      "Un estrés postraumático impide hablar de la persona. ¿Qué puede convenir?|Tratarlo antes|Ignorarlo|Terminar la terapia|Bloquea el acceso al duelo."
    ],
    inc: [
      "Motivos para hacer otra cosa antes|Que la persona llore|Psicosis sin tratar|Riesgo de suicidio alto|Llorar es esperable y no impide empezar."
    ],
    seq: [
      "Ordena las partes de una sesión|Cómo ha ido la semana>Tarea anterior>Trabajo central>Cierre con calma>Nueva tarea"
    ],
    cls: [] },
  { t: "Sesiones 1 a 4: entender y poner suelo",
    tip: "Sesión 1: la historia y la seguridad. Sesión 2: el proceso dual y el círculo que mantiene el duelo. Sesión 3: la red y el cuerpo. Sesión 4: una meta propia. Se habla de metas antes de trabajar la muerte para abrir los dos lados del proceso dual. Adela elige volver a cantar.",
    v: [
      "Sesión 1=Historia, evaluación y seguridad; tarea: traer una foto",
      "Sesión 2=Proceso dual y círculo que mantiene el duelo",
      "Sesión 3=Red, sueño, comida y una persona de confianza",
      "Sesión 4=Una meta propia y su primer paso",
      "Diario de tres líneas=Momento difícil, momento de descanso y nota del termómetro",
      "«Si la pena pesara la mitad…»=Pregunta para encontrar una meta",
      "Adela=Caso ficticio: enviudó hace 19 meses y dejó el coro",
      "Pedir una cosa concreta=Tarea de la sesión sobre la red"
    ],
    g: [
      "La meta de la sesión 4 le importa a la ___, no a la familia.|persona|terapeuta|vecina",
      "En la sesión 2 se busca dónde se ha ___ el proceso.|parado|escrito|curado",
      "A la sesión 3 puede acudir una persona de ___.|confianza|guardia|paso",
      "El primer paso de Adela es ___ una grabación del coro.|escuchar|vender|dirigir",
      "Las cuatro primeras sesiones sirven para entender y poner ___.|suelo|fecha|techo"
    ],
    tf: [
      "Hablar de metas en la cuarta sesión es precipitado.|F|Abre el lado de la restauración desde el principio.",
      "El diario de la sesión 2 ocupa tres líneas al día.|V",
      "La meta la elige la familia, que conoce mejor a la persona.|F|La elige la propia persona.",
      "Adela cena de pie y no entra en el salón: son evitaciones que explorar.|V"
    ],
    q: [
      "¿Qué se hace en la sesión 2?|Dibujar qué mantiene el duelo|Contar la muerte en presente|Despedirse de la terapia|Se explica el proceso dual y se busca dónde se paró.",
      "¿Cuál es un buen primer paso hacia la meta de Adela?|Oír una grabación del coro|Dar un concierto|Olvidar el salón|Es pequeño y está a su alcance.",
      "¿Por qué invitar a alguien de confianza?|Para explicarle cómo ayudar|Para que vigile los deberes|Para que decida las metas|La red también forma parte del trabajo.",
      "¿Qué tarea encaja con la sesión sobre la red?|Pedir algo concreto a alguien|Escribir la carta|Volver al hospital|Ejercita el uso del apoyo."
    ],
    inc: [
      "Contenidos de las sesiones 1 a 4|Leer la carta a quien murió|Evaluar la seguridad|Explicar el proceso dual|La carta llega en la sesión 9."
    ],
    seq: [
      "Ordena las cuatro primeras sesiones|La historia>El mapa del duelo>La red y el cuerpo>Una meta propia"
    ],
    cls: [] },
  { t: "Sesiones 5 a 9: acercarse a la pérdida",
    tip: "Sesión 5: preparar la exposición con una lista de menos a más difícil. 6: contar la muerte en presente. 7: volver a contarla y a un sitio. 8: la culpa. 9: la carta. Volver a contar trae detalles que cambian el relato. Si la persona se desconecta o aparecen ideas de suicidio, se frena.",
    v: [
      "Lista de situaciones evitadas=Jerarquía de menos a más difícil para la exposición",
      "Relato en presente=Contar la muerte como si ocurriera ahora, con apoyo y cierre",
      "Señales para frenar=Desconexión, más consumo, ideas de suicidio",
      "Sesión 5=Preparar la exposición y practicar la calma",
      "Sesión 6=Contar la muerte por primera vez en presente",
      "Sesión 8=Trabajar la culpa con la tarta de responsabilidad",
      "Sesión 9=Preparar, escribir y leer la carta",
      "Detalle nuevo=Adela recordó que le cogió la mano a Tomás"
    ],
    g: [
      "La lista va de menos a más ___.|difícil|cara|antigua",
      "La muerte se cuenta en tiempo ___.|presente|futuro|condicional",
      "Frenar no es ___.|fracasar|descansar|cuidar",
      "En la tarta de Adela, el trozo mayor era el ___.|infarto|salón|coro",
      "Adela volvió a sentarse en el ___ cinco minutos.|salón|coche|coro"
    ],
    tf: [
      "Llorar durante la exposición obliga a detenerla.|F|Llorar es esperable; se frena si se desconecta.",
      "La segunda vez suelen aparecer detalles nuevos.|V",
      "La exposición empieza por la situación más difícil.|F|Se empieza por la más fácil de la lista.",
      "La persona puede cerrar los ojos solo si quiere.|V"
    ],
    q: [
      "Durante el relato, Adela no responde y no sabe dónde está. ¿Qué haces?|Parar y volver al presente|Pedirle más detalles|Esperar en silencio|La desconexión es una señal para frenar.",
      "Adela recordó que le cogió la mano. ¿Qué cambió?|La idea de que murió solo|La causa de la muerte|La fecha del infarto|El detalle corrigió una creencia dolorosa.",
      "¿Qué dice el terapeuta mientras ella cuenta?|«Sigue, ¿qué ves ahora?»|«Eso ya lo dijiste»|«No pienses en ello»|Acompaña con pocas palabras.",
      "¿Qué tarea encaja con la sesión 5?|Practicar lo más fácil de la lista|Entrar de golpe en el sitio peor|Escribir el final de la terapia|Se repite varias veces."
    ],
    inc: [
      "Señales para frenar la exposición|Que aparezca un recuerdo nuevo|Que la persona se desconecte|Que surjan ideas de suicidio|Un recuerdo nuevo suele ser útil."
    ],
    seq: [
      "Ordena las sesiones 5 a 9|Preparar la exposición>Contar la muerte>Volver a contarla>Trabajar la culpa>Escribir la carta"
    ],
    cls: [] },
  { t: "Sesiones 10 a 12: volver a la vida y seguir",
    tip: "Sesión 10: la persona entera y los objetos. 11: un rito y revisar la meta. 12: fechas y final. Para cada fecha se decide con quién, dónde y qué plan B. Hay citas al mes y a los tres o seis meses. Ha ido bien si puede recordar sin quedarse atrapada, no si ya no llora.",
    v: [
      "Sesión 10=Recordar a la persona entera y decidir sobre objetos",
      "Sesión 11=Diseñar un rito y revisar la meta",
      "Sesión 12=Calendario de fechas y final de la terapia",
      "Plan para fechas difíciles=Con quién, dónde y qué alternativa",
      "Seguimiento=Citas al mes y a los tres o seis meses del final",
      "«Ceno sentada»=Frase de Adela que resume su mejoría",
      "Kintsugi=Técnica japonesa que repara cerámica sin ocultar la grieta",
      "Si no mejora=Revisar diagnóstico, lo no contado, los bloqueos y el enfoque"
    ],
    g: [
      "Para cada fecha hay que pensar un plan ___.|B|de ahorro|secreto",
      "El final de la terapia también es una ___.|despedida|prueba|etapa",
      "En el kintsugi la grieta queda a la ___.|vista|sombra|venta",
      "El objetivo es que la pena deje de ___ la vida.|gobernar|aparecer en|recordar",
      "Quien no mejora merece una segunda ___.|opción|multa|culpa"
    ],
    tf: [
      "La terapia ha funcionado cuando ya no duele.|F|Ha funcionado si la pena no gobierna la vida.",
      "Una oleada en Navidad es compatible con estar bien.|V",
      "Quien no mejora es que no se ha esforzado.|F|Se revisan diagnóstico, bloqueos y enfoque.",
      "Quien acompaña duelos necesita supervisión y límites.|V"
    ],
    q: [
      "¿Qué indica mejor que Adela ha mejorado?|Recuerda a Tomás y hace planes|Ya no piensa en él|Ha regalado todas sus cosas|Puede acercarse y alejarse del recuerdo.",
      "Se acerca el primer aniversario. ¿Qué tres cosas se deciden?|Con quién, dónde y plan B|Qué ropa, qué hora y qué flor|Quién paga, quién llora y quién calla|Prepararlo reduce la sorpresa.",
      "Tras doce sesiones no hay cambios. ¿Qué haces?|Revisar diagnóstico y enfoque|Repetir todo igual|Dar el alta sin más|Una parte no responde a la primera terapia.",
      "¿Qué idea del kintsugi se usa aquí?|Volver a usarse sin esconder la grieta|Quedar más bello por haber sufrido|Tirar la pieza y comprar otra|Nadie tiene obligación de mejorar por sufrir."
    ],
    inc: [
      "Señales de que la terapia ha ido bien|No volver a llorar nunca|Poder cambiar de tema|Hacer planes|Llorar a veces es compatible con estar bien."
    ],
    seq: [
      "Ordena el final del programa|La persona entera y los objetos>Un rito y revisar la meta>Fechas y final>Cita al mes>Cita a los tres o seis meses"
    ],
    cls: [] }
] }
);

SP.register(window.COURSE);
})({});
