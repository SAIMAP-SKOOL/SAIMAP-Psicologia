// SAIMAP Psicología · catálogo de cursos y rutas.
// Un curso = una asignatura o un minicurso con su propio temario. Las rutas solo ordenan cursos:
// el progreso se guarda por curso, así que lo hecho en una ruta cuenta en todas.
window.SP_CATALOG = {
  // vidas y Premium: se activan cuando la suscripción de Google Play y el servidor están listos
  features: { vidas: true },
  areas: [
    { id: 'fund', t: 'Fundamentos e historia', ico: 'book' },
    { id: 'basicos', t: 'Procesos psicológicos básicos', ico: 'spark' },
    { id: 'bio', t: 'Bases biológicas', ico: 'neuron' },
    { id: 'des', t: 'Psicología del desarrollo', ico: 'sprout' },
    { id: 'soc', t: 'Psicología social', ico: 'people' },
    { id: 'met', t: 'Metodología y psicometría', ico: 'chart' },
    { id: 'pers', t: 'Personalidad y evaluación', ico: 'id' },
    { id: 'clin', t: 'Psicopatología, clínica y salud', ico: 'heart' },
    { id: 'apl', t: 'Psicología aplicada', ico: 'compass' }
  ],
  // estado: 'ok' (disponible) | 'soon' (próximamente) · hue: tono (0-360) del color propio de la asignatura
  courses: [
    { id: 'bases-biologicas', t: 'Bases Biológicas del Comportamiento', area: 'bio', estado: 'ok', color: 1, hue: 201 },
    { id: 'estadistica-1', t: 'Fundamentos de Estadística', area: 'met', estado: 'ok', color: 2, hue: 177 },
    { id: 'motivacion-emocion', t: 'Motivación y Emoción', area: 'basicos', estado: 'ok', color: 3, hue: 352 },
    { id: 'atencion-percepcion', t: 'Psicología de la Atención y la Percepción', area: 'basicos', estado: 'ok', color: 4, hue: 272 },
    { id: 'interaccion-social', t: 'Psicología de la Interacción Social', area: 'soc', estado: 'ok', color: 5, hue: 186 },
    { id: 'memoria', t: 'Psicología de la Memoria', area: 'basicos', estado: 'ok', color: 1, hue: 230 },
    { id: 'aprendizaje', t: 'Psicología del Aprendizaje', area: 'basicos', estado: 'ok', color: 2, hue: 96 },
    { id: 'desarrollo-infancia', t: 'Desarrollo: Infancia y Adolescencia', area: 'des', estado: 'ok', color: 3, hue: 34 },
    { id: 'social', t: 'Psicología Social', area: 'soc', estado: 'ok', color: 1, hue: 322 },
    { id: 'historia', t: 'Historia de la Psicología', area: 'fund', estado: 'ok', color: 4, hue: 16 },
    { id: 'evaluacion-1', t: 'Evaluación Psicológica I', area: 'pers', estado: 'ok', color: 2, hue: 292 },
    { id: 'evaluacion-2', t: 'Evaluación Psicológica II', area: 'pers', estado: 'ok', color: 3, hue: 250 },
    { id: 'personalidad-1', t: 'Personalidad y Diferencias Individuales I', area: 'pers', estado: 'ok', color: 4, hue: 268 },
    { id: 'personalidad-2', t: 'Personalidad y Diferencias Individuales II', area: 'pers', estado: 'ok', color: 5, hue: 212 },
    { id: 'estadistica-2', t: 'Estadística Aplicada a las Ciencias de la Conducta', area: 'met', estado: 'ok', color: 3, hue: 186 },
    { id: 'desarrollo-adulto', t: 'Desarrollo: Edad Adulta y Vejez', area: 'des', estado: 'ok', color: 1, hue: 4 },
    { id: 'lenguaje', t: 'Psicología del Lenguaje', area: 'basicos', estado: 'ok', color: 4, hue: 128 },
    { id: 'educativa', t: 'Psicología Educativa', area: 'apl', estado: 'ok', color: 2, hue: 150 },
    { id: 'fisiologica', t: 'Psicología Fisiológica', area: 'bio', estado: 'ok', color: 3, hue: 215 },
    { id: 'psicopatologia', t: 'Psicopatología', area: 'clin', estado: 'ok', color: 1, hue: 70 },
    { id: 'intervencion', t: 'Intervención y Tratamientos Psicológicos', area: 'clin', estado: 'ok', color: 4, hue: 307 },
    { id: 'metodos', t: 'Métodos y Diseños de Investigación', area: 'met', estado: 'ok', color: 5, hue: 240 },
    { id: 'clinica', t: 'Psicología Clínica', area: 'clin', estado: 'ok', color: 2, hue: 205 },
    { id: 'salud', t: 'Psicología de la Salud', area: 'clin', estado: 'ok', color: 1, hue: 162 },
    { id: 'pensamiento', t: 'Psicología del Pensamiento', area: 'basicos', estado: 'ok', color: 5, hue: 52 },
    { id: 'trabajo', t: 'Psicología del Trabajo y las Organizaciones', area: 'apl', estado: 'ok', color: 4, hue: 341 },
    { id: 'psicofarmacologia', t: 'Psicofarmacología', area: 'bio', estado: 'ok', color: 3, hue: 142 },
    { id: 'psicometria', t: 'Psicometría', area: 'met', estado: 'ok', color: 2, hue: 82 },
    { id: 'infantil', t: 'Valoración e Intervención en Psicología Infantil', area: 'clin', estado: 'ok', color: 2, hue: 177 },
    { id: 'penitenciaria', t: 'Psicología Penitenciaria', area: 'apl', estado: 'ok', color: 5, hue: 110 },
    { id: 'tept', t: 'Trastorno de Estrés Postraumático', area: 'clin', estado: 'ok', color: 3, hue: 330 }
  ],
  routes: [
    { id: 'grado', t: 'Grado en Psicología', sub: 'Las asignaturas de la carrera, curso a curso', ico: 'cap',
      groups: [
        { t: '1.º curso', courses: ['bases-biologicas', 'historia', 'estadistica-1', 'aprendizaje', 'memoria', 'atencion-percepcion', 'motivacion-emocion', 'desarrollo-infancia', 'social', 'interaccion-social'] },
        { t: '2.º curso', courses: ['psicopatologia', 'fisiologica', 'personalidad-1', 'personalidad-2', 'evaluacion-1', 'evaluacion-2', 'estadistica-2', 'lenguaje', 'desarrollo-adulto', 'educativa'] },
        { t: '3.º curso', courses: ['clinica', 'intervencion', 'salud', 'psicofarmacologia', 'psicometria', 'metodos', 'pensamiento', 'trabajo', 'infantil'] },
        { t: '4.º curso · optativas', courses: ['penitenciaria'] },
        { t: 'Cursos complementarios', courses: ['tept'] }
      ] },
    { id: 'pir', t: 'Preparación PIR', sub: 'Lo común con el grado, ordenado por bloques del examen', ico: 'target',
      groups: [
        { t: 'Psicobiología y psicofarmacología', courses: ['bases-biologicas', 'fisiologica', 'psicofarmacologia'] },
        { t: 'Psicopatología', courses: ['psicopatologia'] },
        { t: 'Clínica, salud e intervención', courses: ['clinica', 'intervencion', 'tept', 'salud', 'infantil'] },
        { t: 'Evaluación y personalidad', courses: ['evaluacion-1', 'evaluacion-2', 'personalidad-1', 'personalidad-2'] },
        { t: 'Procesos básicos', courses: ['aprendizaje', 'memoria', 'atencion-percepcion', 'motivacion-emocion', 'pensamiento', 'lenguaje'] },
        { t: 'Desarrollo y social', courses: ['desarrollo-infancia', 'desarrollo-adulto', 'social', 'interaccion-social', 'trabajo', 'educativa'] },
        { t: 'Metodología', courses: ['metodos', 'estadistica-1', 'estadistica-2', 'psicometria'] },
        { t: 'Historia, profesión y deontología', courses: ['historia'] }
      ] },
    { id: 'libre', t: 'Explorar por mi cuenta', sub: 'Todo el catálogo por áreas', ico: 'compass', groups: null }
  ]
};
