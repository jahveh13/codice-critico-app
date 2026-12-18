export type QuizTopic = 'mitos' | 'contexto' | 'contradicciones' | 'historia';

export interface QuizQuestion {
  id: string;
  topic: QuizTopic;
  topicLabel: string;
  commonTeaching: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  reference: string;
  verseQuote: string;
  contextExplanation: string;
  relatedPassageId?: string;
}

export const QUIZ_TOPIC_LABELS: Record<'todos' | QuizTopic, string> = {
  todos: 'Todos los temas',
  mitos: 'Mitos de púlpito',
  contexto: 'Fuera de contexto',
  contradicciones: 'Contradicciones',
  historia: 'Idioma e historia',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // 1. MITOS DE PÚLPITO VS. TEXTO REAL (6)
  {
    id: 'quiz-dinero-raiz-males',
    topic: 'mitos',
    topicLabel: 'Mitos de púlpito',
    commonTeaching:
      'Suele repetirse que la Biblia declara que «el dinero es la raíz de todos los males».',
    question:
      'Según 1 Timoteo 6:10, ¿qué es exactamente lo que el texto llama «raíz de todos los males»?',
    options: [
      'El dinero y toda propiedad privada',
      'El amor al dinero (la codicia)',
      'El comercio fuera del templo',
      'Acumular riquezas en la vejez',
    ],
    correctIndex: 1,
    reference: '1 Timoteo 6:10 (RVR1960)',
    verseQuote:
      'Porque raíz de todos los males es el amor al dinero, el cual codiciando algunos, se extraviaron de la fe...',
    contextExplanation:
      'El autor no condena el dinero como objeto material, sino la «philargyria» (apego o amor obsesivo al dinero) dentro de una advertencia a líderes comunitarios sobre la avaricia.',
  },
  {
    id: 'quiz-fruto-eden-manzana',
    topic: 'mitos',
    topicLabel: 'Mitos de púlpito',
    commonTeaching:
      'En sermones e ilustraciones cristianas se afirma casi siempre que Adán y Eva comieron una manzana.',
    question:
      '¿Cómo describe realmente Génesis 3 aquello que comieron en el huerto de Edén?',
    options: [
      'Una manzana roja del oriente',
      'Un higo sagrado del árbol del sur',
      'Simplemente «del fruto del árbol», sin especificar especie',
      'Uvas fermentadas del árbol de la vida',
    ],
    correctIndex: 2,
    reference: 'Génesis 3:3, 6 (RVR1960)',
    verseQuote:
      'Pero del fruto del árbol que está en medio del huerto dijo Dios: No comeréis de él... y tomó de su fruto, y comió.',
    contextExplanation:
      'El hebreo «peri» significa simplemente «fruto». La asociación con la manzana surgió siglos después en Europa por un juego de palabras en latín («malum» significa tanto «mal» como «manzana») y por el arte renacentista.',
  },
  {
    id: 'quiz-tres-reyes-magos',
    topic: 'mitos',
    topicLabel: 'Mitos de púlpito',
    commonTeaching:
      'La tradición eclesial enseña que «tres reyes magos» visitaron a Jesús recién nacido en el pesebre.',
    question:
      '¿Qué dice en realidad el relato de Mateo 2 sobre estos visitantes?',
    options: [
      'Eran tres monarcas llamados Melchor, Gaspar y Baltasar en un establo',
      'Eran «magos» (astrólogos) sin número especificado que visitaron a un «niño» en una «casa»',
      'Eran cuatro sacerdotes judíos que llegaron la misma noche del parto',
      'Eran gobernadores romanos enviados por César Augusto',
    ],
    correctIndex: 1,
    reference: 'Mateo 2:1, 11 (RVR1960)',
    verseQuote:
      'Vinieron del oriente a Jerusalén unos magos... Y al entrar en la casa, vieron al niño con su madre María...',
    contextExplanation:
      'Mateo nunca dice que fueran reyes ni que fueran tres (el número tres se dedujo luego por los tres regalos). El griego «magoi» designaba a astrólogos persas o babilonios, y llegan tiempo después a una «casa» (v. 11), no a un pesebre.',
  },
  {
    id: 'quiz-lucifer-rey-babilonia',
    topic: 'mitos',
    topicLabel: 'Mitos de púlpito',
    commonTeaching:
      'Se predica habitualmente que «Lucifer» en Isaías 14 es el nombre propio de Satanás antes de caer del cielo.',
    question:
      'En el contexto explícito de Isaías 14:4–12, ¿a quién va dirigido el lamento sobre el «Lucero, hijo de la mañana»?',
    options: [
      'Al diablo tras su rebelión previa a la creación de Adán',
      'Al rey humano de Babilonia en un poema satírico sobre su caída política',
      'Al sumo sacerdote de Jerusalén durante el exilio',
      'Al arcángel Miguel tras el diluvio universal',
    ],
    correctIndex: 1,
    reference: 'Isaías 14:4, 12 (RVR1960)',
    verseQuote:
      'Pronunciarás este proverbio contra el rey de Babilonia, y dirás: ¡Cómo caíste del cielo, oh Lucero, hijo de la mañana!',
    contextExplanation:
      'El propio versículo 4 identifica al destinatario: «el rey de Babilonia» (metáfora del planeta Venus, «Helel ben Shahar» en hebreo). «Lucifer» es la traducción latina de la Vulgata para «portador de luz» (estrella del alba), reinterpretada siglos más tarde por teólogos cristianos como mito sobre Satanás.',
  },
  {
    id: 'quiz-sodoma-ezequiel',
    topic: 'mitos',
    topicLabel: 'Mitos de púlpito',
    commonTeaching:
      'En muchos púlpitos se afirma que según toda la Biblia, el pecado por el que Dios destruyó a Sodoma fue exclusivamente la homosexualidad.',
    question:
      'Cuando el profeta Ezequiel enumera explícitamente «la maldad de Sodoma» en Ezequiel 16:49, ¿qué señala?',
    options: [
      'Adorar ídolos egipcios en el desierto',
      'Soberbia, abundancia ociosa y no ayudar al pobre ni al necesitado',
      'Comer animales impuros prohibidos por Levítico',
      'Rechazar los sacrificios del templo de Jerusalén',
    ],
    correctIndex: 1,
    reference: 'Ezequiel 16:49 (RVR1960)',
    verseQuote:
      'He aquí que esta fue la maldad de Sodoma tu hermana: soberbia, saciedad de pan, y abundancia de ociosidad tuvieron ella y sus hijas; y no fortaleció la mano del afligido y del menesteroso.',
    contextExplanation:
      'Para la tradición profética de Israel (Ezequiel 16:49; Isaías 1:10-17; Lucas 10:10-12), Sodoma representaba sobre todo la arrogancia social, la inhospitalidad violenta hacia los forasteros y el abandono de los pobres.',
  },
  {
    id: 'quiz-ojo-por-ojo-contexto',
    topic: 'mitos',
    topicLabel: 'Mitos de púlpito',
    commonTeaching:
      'Se suele citar «ojo por ojo» como una orden para que las personas tomen venganza personal.',
    question:
      'En el contexto legal del Antiguo Oriente (Éxodo 21:22–25), ¿para qué servía la llamada ley del talión?',
    options: [
      'Obligaba a cada familia a vengarse por su propia mano sin jueces',
      'Limitaba el castigo judicial para evitar represalias desproporcionadas',
      'Aplicaba únicamente si la víctima era un sacerdote del templo',
      'Permitía cobrar diez veces el daño causado por un extranjero',
    ],
    correctIndex: 1,
    reference: 'Éxodo 21:23–24 (RVR1960)',
    verseQuote:
      'Mas si hubiere muerte, entonces pagarás vida por vida, ojo por ojo, diente por diente, mano por mano, pie por pie.',
    contextExplanation:
      'Adaptada de códigos legales mesopotámicos previos como el de Hammurabi, la regla buscaba frenar las escaladas de sangre entre clanes fijando un tope máximo equivalente al daño (a menudo compensado económicamente salvo en homicidio, como muestra Éxodo 21:26–30).',
  },

  // 2. TEXTOS SACADOS DE CONTEXTO (6)
  {
    id: 'quiz-todo-lo-puedo',
    topic: 'contexto',
    topicLabel: 'Fuera de contexto',
    commonTeaching:
      'Se usa Filipenses 4:13 como promesa de éxito deportivo, laboral o financiero («si crees, puedes lograr cualquier meta»).',
    question:
      'Si lees los versículos inmediatos (Filipenses 4:11–12), ¿de qué hablaba realmente Pablo al escribir «Todo lo puedo en Cristo»?',
    options: [
      'De vencer ejércitos enemigos mediante oración',
      'De saber resistir tanto la pobreza y el hambre como la abundancia estando preso',
      'De realizar milagros físicos en cualquier ciudad',
      'De multiplicar las finanzas de quienes donan a la iglesia',
    ],
    correctIndex: 1,
    reference: 'Filipenses 4:11–13 (RVR1960)',
    verseQuote:
      'Sé vivir humildemente, y sé tener abundancia; en todo y por todo estoy enseñado, así para estar saciado como para tener hambre... Todo lo puedo en Cristo que me fortalece.',
    contextExplanation:
      'Escrita desde prisión agradeciendo ayuda económica de Filipos, la frase significa «tengo fuerzas para soportar cualquier privación o circunstancia», exactamente lo opuesto a una garantía de triunfo o prosperidad material.',
  },
  {
    id: 'quiz-dos-o-tres-congregados',
    topic: 'contexto',
    topicLabel: 'Fuera de contexto',
    commonTeaching:
      'En cultos con poca asistencia se cita Mateo 18:20 para decir que basta con dos o tres creyentes para que Dios escuche la reunión.',
    question:
      'En el capítulo completo (Mateo 18:15–20), ¿a qué situación concreta se refiere Jesús al hablar de «dos o tres»?',
    options: [
      'Al quórum mínimo para celebrar la cena pascual',
      'A los testigos requeridos en un juicio interno para resolver una disputa o expulsar a un miembro',
      'Al número mínimo de cantores en una sinagoga',
      'A la cantidad de apóstoles necesarios para fundar una iglesia',
    ],
    correctIndex: 1,
    reference: 'Mateo 18:16, 20 (RVR1960)',
    verseQuote:
      'Toma aún contigo a uno o dos, para que en boca de dos o tres testigos conste toda palabra... Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos.',
    contextExplanation:
      'Todo el párrafo (vv. 15-20) adapta la norma judicial de Deuteronomio 19:15 sobre «dos o tres testigos» para validar decisiones disciplinarias de la comunidad, no trata sobre asistencia a cultos ni fórmulas de oración.',
  },
  {
    id: 'quiz-jeremias-29-11',
    topic: 'contexto',
    topicLabel: 'Fuera de contexto',
    commonTeaching:
      'Jeremías 29:11 se predica como promesa individual inmediata de bienestar, salud y prosperidad sin sufrimiento.',
    question:
      'Según Jeremías 29:1–10, ¿a quién y bajo qué plazo exacto iba dirigida esa promesa de «planes de bienestar»?',
    options: [
      'A cualquier persona que lea el versículo de forma individual hoy',
      'A los judíos deportados en Babilonia, tras anunciarles que vivirán allí exiliados 70 años',
      'Al rey Salomón al inaugurar el primer templo',
      'A los discípulos en Galilea antes de Pentecostés',
    ],
    correctIndex: 1,
    reference: 'Jeremías 29:10–11 (RVR1960)',
    verseQuote:
      'Cuando en Babilonia se cumplan los setenta años, yo os visitaré... Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal.',
    contextExplanation:
      'Es una carta a exiliados en el año 597 a. C. diciéndoles que acepten su cautiverio, construyan casas en Babilonia y esperen 70 años (una generación completa que moriría en el exilio) antes del retorno futuro del pueblo.',
  },
  {
    id: 'quiz-malaquias-diezmo',
    topic: 'contexto',
    topicLabel: 'Fuera de contexto',
    commonTeaching:
      'Se cita Malaquías 3:8–10 cada domingo para exigir el 10 % del salario en dinero a los asistentes bajo amenaza de maldición.',
    question:
      '¿A quiénes reprende el libro de Malaquías por «robar a Dios» y en qué consistía el diezmo bíblico en ese contexto?',
    options: [
      'A los sacerdotes del templo por desviar ofrendas agrícolas y sacrificios de alimentos',
      'A los obreros gentiles por no entregar el 10 % de su sueldo en monedas romanas',
      'A los apóstoles por no recaudar impuestos en Jerusalén',
      'Exclusivamente a los reyes extranjeros de Persia',
    ],
    correctIndex: 0,
    reference: 'Malaquías 2:1; 3:10 (RVR1960)',
    verseQuote:
      'Ahora, pues, oh sacerdotes, para vosotros es este mandamiento... Traed todos los diezmos al alfolí y haya alimento en mi casa.',
    contextExplanation:
      'Desde Malaquías 1:6 y 2:1, la acusación va contra los sacerdotes corruptos que presentaban animales defectuosos y retenían las provisiones agrícolas («alimento en mi casa»). El diezmo mosaico consistía en cosechas y ganado (Deuteronomio 14:22-29), nunca en salarios en efectivo de iglesias cristianas.',
  },
  {
    id: 'quiz-oseas-falta-conocimiento',
    topic: 'contexto',
    topicLabel: 'Fuera de contexto',
    commonTeaching:
      'Oseas 4:6 («mi pueblo fue destruido porque le faltó conocimiento») se usa contra fieles laicos por no leer suficiente o no estudiar.',
    question:
      '¿A quién culpa directamente el verso completo de Oseas 4:6 por esa falta de conocimiento?',
    options: [
      'A los niños que no aprendían a leer hebreo',
      'Al sacerdote que desechó la instrucción, por lo que Dios desecha su sacerdocio',
      'A los campesinos por desconocer astronomía',
      'A los soldados israelitas durante la batalla de Jericó',
    ],
    correctIndex: 1,
    reference: 'Oseas 4:6 (RVR1960)',
    verseQuote:
      'Mi pueblo fue destruido, porque le faltó conocimiento. Por cuanto desechaste el conocimiento, yo te echaré del sacerdocio; y porque olvidaste la ley de tu Dios, también yo me olvidaré de tus hijos.',
    contextExplanation:
      'El pasaje completo (vv. 4–9) es una denuncia profética contra el clero del Reino del Norte que lucraba con los pecados del pueblo y descuidaba la justicia social, no un reproche genérico a la ignorancia de los oyentes.',
  },
  {
    id: 'quiz-timoteo-silencio-mujer',
    topic: 'contexto',
    topicLabel: 'Fuera de contexto',
    commonTeaching:
      'Se presenta 1 Timoteo 2:11–12 como postura unánime del Nuevo Testamento frente a Gálatas 3:28 o el liderazgo de Febe y Junia.',
    question:
      '¿Qué afirma textualmente 1 Timoteo 2:11–15 y qué consenso histórico-crítico existe sobre su autoría?',
    options: [
      'Prohíbe a la mujer enseñar o ejercer autoridad sobre el varón, escrito por un seguidor posterior a Pablo (carta pastoral)',
      'Ordena que todas las mujeres dirijan las iglesias en Éfeso escrito personalmente por Pablo en el año 40',
      'Solo habla de las esposas de los reyes romanos',
      'Es una cita literal del libro de Proverbios',
    ],
    correctIndex: 0,
    reference: '1 Timoteo 2:11–12 (RVR1960)',
    verseQuote:
      'La mujer aprenda en silencio, con toda sujeción. Porque no permito a la mujer enseñar, ni ejercer dominio sobre el hombre, sino estar en silencio.',
    contextExplanation:
      'El texto sí impone subordinación femenina apelando a Adán y Eva, pero la mayoría de historiadores ubica las cartas pastorales (1-2 Timoteo, Tito) a fines del siglo I o inicios del II por autores anónimos en nombre de Pablo, reflejando una jerarquización más conservadora que las cartas auténticas donde Pablo elogia a la diaconisa Febe (Rom. 16:1) y a la apóstol Junia (Rom. 16:7).',
    relatedPassageId: '1-timoteo-2-11',
  },

  // 3. CONTRADICCIONES TEXTUALES (6)
  {
    id: 'quiz-censo-david',
    topic: 'contradicciones',
    topicLabel: 'Contradicciones',
    commonTeaching:
      'Se enseña que toda la Biblia presenta una historia totalmente uniforme y sin contradicciones entre sus libros.',
    question:
      'Sobre el censo que trajo una peste a Israel, ¿quién incitó a David según 2 Samuel 24:1 vs. 1 Crónicas 21:1?',
    options: [
      'En ambos libros fue únicamente Satanás',
      'En 2 Samuel fue la ira de Jehová; en 1 Crónicas (siglos después) fue Satanás',
      'En 2 Samuel fue el profeta Natán; en 1 Crónicas fue Joab',
      'En ambos textos fue iniciativa propia del rey Saúl',
    ],
    correctIndex: 1,
    reference: '2 Samuel 24:1 vs. 1 Crónicas 21:1 (RVR1960)',
    verseQuote:
      'Volvió a encenderse la ira de Jehová contra Israel, e incitó a David... / Pero Satanás se levantó contra Israel, e incitó a David...',
    contextExplanation:
      '2 Samuel (más antiguo) atribuía a Dios tanto el bien como las pruebas funestas. Siglos después, en época persa, el cronista consideró inaceptable que Dios incitara al pecado y trasladó la acción a «Satanás».',
    relatedPassageId: '2-samuel-24-vs-1-cronicas-21',
  },
  {
    id: 'quiz-animales-arca-noe',
    topic: 'contradicciones',
    topicLabel: 'Contradicciones',
    commonTeaching:
      'La historia infantil del arca de Noé afirma siempre que entraron exactamente «dos de cada animal».',
    question:
      '¿Qué diferencia numérica aparece entre Génesis 6:19 y Génesis 7:2 respecto a los animales limpios?',
    options: [
      'Génesis 6 dice una pareja de todo ser vivo; Génesis 7 ordena siete parejas de cada animal limpio y de aves',
      'Génesis 6 dice diez parejas de cada especie y Génesis 7 solo machos',
      'No hay diferencia: ambos capítulos dicen exactamente dos de todos',
      'Génesis 7 excluye por completo las aves del arca',
    ],
    correctIndex: 0,
    reference: 'Génesis 6:19 vs. Génesis 7:2–3 (RVR1960)',
    verseQuote:
      'De todo lo que vive... dos de cada especie meterás en el arca... / De todo animal limpio tomarás siete parejas, macho y su hembra...',
    contextExplanation:
      'El relato del Diluvio combina dos fuentes distintas entrelazadas: la Sacerdotal (que manda meter una pareja de cada especie) y la Yahvista (que manda siete parejas de animales limpios para poder ofrecer sacrificios al salir).',
    relatedPassageId: 'genesis-6-vs-7-arca',
  },
  {
    id: 'quiz-muerte-judas',
    topic: 'contradicciones',
    topicLabel: 'Contradicciones',
    commonTeaching:
      'Los sermones fusionan en una sola historia los relatos de Mateo y Hechos sobre el final de Judas Iscariote.',
    question:
      '¿Cómo difieren exactamente Mateo 27:5 y Hechos 1:18 sobre la muerte de Judas y la compra del campo?',
    options: [
      'En Mateo se ahoga en el mar; en Hechos muere anciano en Roma',
      'En Mateo devuelve las monedas, se ahorca y los sacerdotes compran el campo; en Hechos él compra el campo y cae de cabeza reventando por en medio',
      'En ambos libros muere apedreado por orden de Pilato',
      'En Mateo lo matan los romanos; en Hechos huye a Egipto',
    ],
    correctIndex: 1,
    reference: 'Mateo 27:5–7 vs. Hechos 1:18 (RVR1960)',
    verseQuote:
      'Arrojando las piezas de plata en el templo... fue y se ahorcó. / Este, pues, con el salario de su iniquidad adquirió un campo, y cayendo de cabeza, se reventó por la mitad...',
    contextExplanation:
      'Son dos tradiciones independientes que explican por vías incompatibles el nombre arameo del terreno «Acéldama» (Campo de Sangre): dinero manchado devuelto por Judas vs. muerte violenta de Judas dentro de un terreno comprado por él.',
    relatedPassageId: 'mateo-27-vs-hechos-1',
  },
  {
    id: 'quiz-quien-mato-goliat',
    topic: 'contradicciones',
    topicLabel: 'Contradicciones',
    commonTeaching:
      'Se da por sentado que en toda la Biblia solo David mató al gigante Goliat.',
    question:
      '¿Qué afirma textualmente 2 Samuel 21:19 en comparación con la famosa historia de David en 1 Samuel 17?',
    options: [
      'Que Goliat murió de enfermedad antes de la batalla',
      'Que «Elhanán, hijo de Jaare-oregim de Belén, mató a Goliat geteo»',
      'Que Saúl derrotó a Goliat antes de coronar a David',
      'Que Goliat sobrevivió y se convirtió en guardia de David',
    ],
    correctIndex: 1,
    reference: '2 Samuel 21:19 vs. 1 Crónicas 20:5 (RVR1960)',
    verseQuote:
      'Hubo otra vez guerra en Gob contra los filisteos, en la cual Elhanán, hijo de Jaare-oregim de Belén, mató a Goliat geteo, el asta de cuya lanza era como un rodillo de telar.',
    contextExplanation:
      'En el texto más antiguo (2 Samuel 21:19), el matador de Goliat es Elhanán. Siglos más tarde, al notar la contradicción con 1 Samuel 17, el autor de 1 Crónicas 20:5 alteró el texto añadiendo «a Lahmi, hermano de Goliat».',
  },
  {
    id: 'quiz-hora-crucifixion',
    topic: 'contradicciones',
    topicLabel: 'Contradicciones',
    commonTeaching:
      'Se lee la Pasión como una cronología única sin notar las diferencias entre los Evangelios.',
    question:
      '¿Qué contradicción horaria y de calendario existe entre Marcos 15:25 y Juan 19:14 sobre la crucifixión?',
    options: [
      'Marcos dice que ya estaba crucificado a la hora tercera (9:00 a. m.) tras cenar la Pascua; Juan dice que a la hora sexta (12:00 m.) aún estaba en juicio antes de la Pascua',
      'Marcos sitúa la crucifixión en invierno y Juan en otoño',
      'Juan afirma que ocurrió de noche a la luz de antorchas',
      'Ambos coinciden en la hora exacta y en el día de la cena pascual',
    ],
    correctIndex: 0,
    reference: 'Marcos 15:25 vs. Juan 19:14 (RVR1960)',
    verseQuote:
      'Era la hora tercera cuando le crucificaron. / Era la preparación de la pascua, y como la hora sexta. Entonces dijo a los judíos: ¡He aquí vuestro Rey!',
    contextExplanation:
      'Además de discrepar en 3 horas, la teología de Juan adelanta la muerte de Jesús al día previo (la preparación de la Pascua) para que muera a la misma hora en que los sacerdotes degollaban los corderos pascuales en el templo.',
    relatedPassageId: 'marcos-15-vs-juan-19',
  },
  {
    id: 'quiz-quien-cargo-cruz',
    topic: 'contradicciones',
    topicLabel: 'Contradicciones',
    commonTeaching:
      'Se suele combinar sin problema la imagen de Jesús cayendo y Simón de Cirene cargando la cruz dentro de todos los Evangelios.',
    question:
      '¿Cómo describe específicamente el Evangelio de Juan (19:17) el trayecto al Gólgota frente a Marcos, Mateo y Lucas?',
    options: [
      'Juan también relata con detalle que Simón de Cirene la cargó todo el camino',
      'Juan omite a Simón y afirma que Jesús «cargando su cruz, salió al lugar llamado de la Calavera»',
      'Juan dice que Pedro cargó el madero hasta el monte',
      'Juan no menciona ninguna cruz sino una hoguera',
    ],
    correctIndex: 1,
    reference: 'Juan 19:17 vs. Marcos 15:21 (RVR1960)',
    verseQuote:
      'Y él, cargando su cruz, salió al lugar llamado de la Calavera, y en hebreo, Gólgota...',
    contextExplanation:
      'En los sinópticos obligan a Simón de Cirene a llevar la cruz porque Jesús estaba exhausto; en la cristología de Juan, Jesús mantiene soberanía absoluta sobre su propio destino y carga su cruz por sí mismo.',
    relatedPassageId: 'mateo-27-32-vs-juan-19-17',
  },

  // 4. IDIOMA ORIGINAL, HISTORIA Y CANON (6)
  {
    id: 'quiz-isaias-7-14-almah',
    topic: 'historia',
    topicLabel: 'Idioma e historia',
    commonTeaching:
      'Se afirma que Isaías 7:14 profetizó literalmente el nacimiento virginal de Jesús siglos antes usando la palabra hebrea exacta para «virgen».',
    question:
      'En el texto hebreo de Isaías 7:14, ¿qué palabra original se usó y cuál era su contexto histórico?',
    options: [
      'Usa «almah» (mujer joven en edad fértil) como señal inmediata para el rey Acaz en el siglo VIII a. C.',
      'Usa «betulah» (virgen estricta) refiriéndose explícitamente a Nazaret',
      'Fue escrito directamente en griego por Isaías en el siglo I',
      'Significa «madre de todos los profetas» dentro de un salmo de David',
    ],
    correctIndex: 0,
    reference: 'Isaías 7:14–16 (RVR1960)',
    verseQuote:
      'He aquí que la virgen concebirá, y dará a luz un hijo... Porque antes que el niño sepa desechar lo malo y escoger lo bueno, la tierra de los dos reyes que tú temes será abandonada.',
    contextExplanation:
      'El hebreo tiene «betulah» para virginidad estricta, pero Isaías emplea «almah» (joven). La señal era para tranquilizar al rey Acaz en 734 a. C. antes de que ese niño creciera. La traducción griega (Septuaginta) usó «parthenos» y Mateo la releyó tipológicamente siglos después.',
  },
  {
    id: 'quiz-mujer-adultera-manuscritos',
    topic: 'historia',
    topicLabel: 'Idioma e historia',
    commonTeaching:
      'El famoso episodio «el que esté libre de pecado que arroje la primera piedra» se enseña como parte original indiscutible del Evangelio de Juan.',
    question:
      '¿Qué muestran los papiros y códices griegos más antiguos del Nuevo Testamento respecto a Juan 7:53–8:11?',
    options: [
      'Aparece subrayado en tinta dorada en todos los papiros del siglo II',
      'No existe en los manuscritos griegos más antiguos (P66, P75, Sinaítico, Vaticano); fue añadido siglos después',
      'Originalmente pertenecía al libro del Apocalipsis',
      'Fue escrito primero en latín por el apóstol Juan en Roma',
    ],
    correctIndex: 1,
    reference: 'Juan 7:53–8:11 (RVR1960 · Nota crítica)',
    verseQuote:
      'El que de vosotros esté sin pecado sea el primero en arrojar la piedra contra ella.',
    contextExplanation:
      'Aunque es un relato muy apreciado éticamente, la crítica textual unánime confirma que falta en los testigos más tempranos (siglos II–IV) y en otros manuscritos posteriores aparece ubicado incluso en Lucas o al final de Juan.',
  },
  {
    id: 'quiz-marcos-16-final-largo',
    topic: 'historia',
    topicLabel: 'Idioma e historia',
    commonTeaching:
      'Se cita Marcos 16:17–18 («tomarán en las manos serpientes, y si bebieren cosa mortífera, no les hará daño») como promesa directa de Jesús.',
    question:
      '¿Dónde termina realmente el Evangelio de Marcos en los dos códices griegos completos más antiguos (Sinaítico y Vaticano)?',
    options: [
      'En Marcos 16:20 con la ascensión al cielo',
      'En Marcos 16:8, con las mujeres huyendo asustadas del sepulcro vacío sin ver aún a Jesús',
      'En un capítulo 17 perdido descubierto en Qumrán',
      'Con la conversión de Poncio Pilato',
    ],
    correctIndex: 1,
    reference: 'Marcos 16:8 vs. 16:9–20 (RVR1960)',
    verseQuote:
      'Y ellas se fueron huyendo del sepulcro, porque les había tomado temblor y espanto; ni decían nada a nadie, porque tenían miedo.',
    contextExplanation:
      'Los versículos 16:9–20 son una adición del siglo II redactada por escribas posteriores que querían darle al evangelio más antiguo un cierre con apariciones semejantes a Mateo y Lucas.',
  },
  {
    id: 'quiz-gehena-infierno',
    topic: 'historia',
    topicLabel: 'Idioma e historia',
    commonTeaching:
      'Cuando la Biblia dice «infierno», se asume que todos los autores describen un reino subterráneo gobernado por demonios con tridentes.',
    question:
      '¿Qué era literalmente «Gehena» (traducido como «infierno» en los Evangelios) para los habitantes de Jerusalén en el siglo I?',
    options: [
      'El nombre griego del palacio de Herodes',
      'El valle de Ben-Hinom a las afueras de Jerusalén, símbolo histórico de juicio e impureza',
      'Una isla volcánica frente a Galilea',
      'La traducción hebrea de la ciudad de Babilonia',
    ],
    correctIndex: 1,
    reference: 'Mateo 5:22; Jeremías 7:31–32 (RVR1960)',
    verseQuote:
      'Cualquiera que le diga: Fatuo, quedará expuesto al infierno [griego: Gehenna] de fuego.',
    contextExplanation:
      'Las traducciones españolas mezclan bajo una sola palabra («infierno») términos muy distintos: el «Seol» hebreo (la tumba o morada neutra de todos los muertos), el «Hades» griego y la «Gehena» (el valle real de Hinom al sur de Jerusalén).',
  },
  {
    id: 'quiz-esclavitud-biblica',
    topic: 'historia',
    topicLabel: 'Idioma e historia',
    commonTeaching:
      'Se suele asegurar que la Biblia condena de raíz toda forma de esclavitud desde el Antiguo Testamento.',
    question:
      '¿Qué establece explícitamente el código legal de Éxodo 21:20–21 respecto al dueño que golpea a su siervo o esclavo?',
    options: [
      'Declara libre de inmediato a cualquier esclavo extranjero al primer golpe',
      'Permite castigarlo físicamente sin pena de muerte si sobrevive uno o dos días, «porque su dinero es»',
      'Prohíbe poseer cualquier siervo bajo pena de destierro',
      'Aplica exactamente los mismos derechos ciudadanos que al rey',
    ],
    correctIndex: 1,
    reference: 'Éxodo 21:20–21 (RVR1960)',
    verseQuote:
      'Mas si sobreviviere por un día o dos, no será castigado, porque es su dinero.',
    contextExplanation:
      'La legislación bíblica antigua (como todo el Cercano Oriente) regulaba y daba por sentada la esclavitud como institución económica, diferenciando incluso entre siervos hebreos temporales y esclavos extranjeros perpetuos (Levítico 25:44–46).',
    relatedPassageId: 'exodo-21-20',
  },
  {
    id: 'quiz-idioma-nuevo-testamento',
    topic: 'historia',
    topicLabel: 'Idioma e historia',
    commonTeaching:
      'Mucha gente cree que el Nuevo Testamento fue escrito originalmente en hebreo o en latín por el Imperio romano.',
    question:
      '¿En qué idioma se redactaron originalmente todos los libros del Nuevo Testamento que conservamos?',
    options: [
      'En latín clásico de la corte imperial',
      'En griego koiné (griego común hablado en el Mediterráneo oriental)',
      'En arameo antiguo de Babilonia',
      'En hebreo masorético medieval',
    ],
    correctIndex: 1,
    reference: 'Manuscritos del Nuevo Testamento (Siglos I–IV)',
    verseQuote:
      'En el principio era el Verbo [griego: ὁ λόγος, ho lógos]...',
    contextExplanation:
      'Aunque Jesús hablaba arameo en Galilea, los Evangelios, las cartas de Pablo y el Apocalipsis fueron compuestos en griego koiné, lo que explica juegos de palabras griegos y que casi siempre citen el Antiguo Testamento según la traducción griega Septuaginta.',
  },
];
