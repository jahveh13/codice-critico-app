export type PassageCategory = 'controvertido' | 'erroneo' | 'contradictorio';
export type Testament = 'Antiguo Testamento' | 'Nuevo Testamento';

export interface BiblicalPassage {
  id: string;
  folio: string;
  category: PassageCategory;
  categoryLabel: string;
  testament: Testament;
  book: string;
  reference: string;
  title: string;
  quote: string;
  secondaryReference?: string;
  secondaryQuote?: string;
  criticalSummary: string;
  dailyMessage?: string;
  scholarlyAnalysis: string;
  historicalContext: string;
  translationNote: string;
  plateImage?: string;
  plateCaption?: string;
}

export const ARCHIVAL_PLATES = {
  codex: '/src/assets/images/codex_hero_manuscript_1796739017139.jpg',
  palimpsest: '/src/assets/images/plate_contradiction_palimpsest_1796739016618.jpg',
  stele: '/src/assets/images/plate_archaeology_tablet_1796739018229.jpg',
} as const;

export const PASSAGES: BiblicalPassage[] = [
  {
    id: '2-reyes-2-23',
    folio: 'FOL. 01',
    category: 'controvertido',
    categoryLabel: 'Controvertido',
    testament: 'Antiguo Testamento',
    book: '2 Reyes',
    reference: '2 Reyes 2:23–24',
    title: 'La maldición de Eliseo y las cuarenta y dos víctimas',
    quote:
      'Después subió de allí a Bet-el; y subiendo por el camino, salieron unos muchachos de la ciudad, y se burlaban de él, diciendo: ¡Calvo, sube! ¡Calvo, sube! Y mirando él atrás, los vio, y los maldijo en el nombre de Jehová. Y salieron dos osos del monte, y despedazaron de ellos a cuarenta y dos muchachos.',
    criticalSummary:
      'Una burla infantil o juvenil sobre la calvicie del profeta desencadena una represalia divina mortal ejecutada por dos osas.',
    scholarlyAnalysis:
      'Desde la ética contemporánea y la exégesis crítica, este episodio ilustra la desproporción punitiva presente en las leyendas proféticas del ciclo de Elías y Eliseo. Aunque parte de la apologética tradicional traduce el hebreo «nearim qetanim» como "jóvenes adultos" o "banda hostil", el vocablo se emplea habitualmente en el texto masorético para referirse a niños o adolescentes.',
    historicalContext:
      'Bet-el era un santuario rival en el Reino del Norte (Israel) asociado al culto del becerro de oro. El relato busca infundir temor reverencial hacia la autoridad profética frente a centros religiosos considerados heterodoxos por los redactores deuteronomistas.',
    translationNote: 'Reina-Valera 1960 · Hebreo: דֻּבִּים (dubbim, osas en femenino plural).',
    plateImage: ARCHIVAL_PLATES.codex,
    plateCaption: 'Lámina I · Códice abierto en mesa de estudio documental.',
  },
  {
    id: 'genesis-1-vs-2',
    folio: 'FOL. 02',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Antiguo Testamento',
    book: 'Génesis',
    reference: 'Génesis 1:25–27',
    secondaryReference: 'Génesis 2:18–19',
    title: 'Doble relato incompatible sobre el orden de la Creación',
    quote:
      'E hizo Dios animales de la tierra según su género... Y creó Dios al hombre a su imagen, a imagen de Dios lo creó; varón y hembra los creó.',
    secondaryQuote:
      'Y dijo Jehová Dios: No es bueno que el hombre esté solo; le haré ayuda idónea para él. Jehová Dios formó, pues, de la tierra toda bestia del campo, y toda ave de los cielos, y las trajo a Adán para que viese cómo las había de llamar.',
    criticalSummary:
      'Génesis 1 sitúa la creación de los animales antes que la pareja humana; Génesis 2 forma primero al varón, luego a los animales y por último a la mujer.',
    dailyMessage:
      'Dos relatos en las primeras páginas de la Biblia narran en orden opuesto la aparición del ser humano y los animales.',
    scholarlyAnalysis:
      'La hipótesis documentaria explica esta divergencia como la yuxtaposición de dos tradiciones teológicas independientes: la fuente Sacerdotal (P, Génesis 1:1–2:4a), de tono litúrgico y cósmico donde «Elohim» crea por la palabra, y la fuente Yahvista (J, Génesis 2:4b–25), más antigua y antropomórfica donde «Yahvé Elohim» modela con barro como un alfarero.',
    historicalContext:
      'Además de invertir la secuencia entre fauna, flora (desierto seco vs. océano primordial) y humanidad, ambos capítulos difieren en el método creativo, el nombre divino empleado y la aparición simultánea o secuencial de varón y mujer.',
    translationNote: 'Reina-Valera 1960 · Comparación entre fuente Sacerdotal (P) y fuente Yahvista (J).',
    plateImage: ARCHIVAL_PLATES.palimpsest,
    plateCaption: 'Lámina II · Palimpsesto con estratos textuales superpuestos.',
  },
  {
    id: 'levitico-11-6',
    folio: 'FOL. 03',
    category: 'erroneo',
    categoryLabel: 'Erróneo',
    testament: 'Antiguo Testamento',
    book: 'Levítico',
    reference: 'Levítico 11:6',
    title: 'Clasificación biológica errónea de la liebre como rumiante',
    quote:
      'Asimismo la liebre, porque rumia, pero no tiene pezuña, la tendréis por inmunda.',
    criticalSummary:
      'El código dietético levítico atribuye a la liebre (y al damán en el versículo 5) la condición fisiológica de rumiante.',
    scholarlyAnalysis:
      'Desde la anatomía comparada, los lagomorfos (liebres y conejos) carecen de estómago policavitario y no regurgitan bolo alimenticio para remasticarlo. Realizan cecotrofia —ingestión nocturna de heces blandas ricas en nutrientes— acompañada de movimientos mandibulares constantes que un observador antiguo confundió con la rumia de bovinos y caprinos.',
    historicalContext:
      'El pasaje refleja taxonomía fenoménica del Antiguo Oriente Próximo (siglos VI–V a. C.) basada en la observación visual externa más que en conocimiento anatómico estricto.',
    translationNote: 'Reina-Valera 1960 · Hebreo: מַעֲלַת גֵּרָה (ma‘alat gerah, «que hace subir la rumia»).',
    plateImage: ARCHIVAL_PLATES.stele,
    plateCaption: 'Lámina III · Estela antigua del Cercano Oriente con inscripciones legales.',
  },
  {
    id: '2-samuel-24-vs-1-cronicas-21',
    folio: 'FOL. 04',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Antiguo Testamento',
    book: '2 Samuel / 1 Crónicas',
    reference: '2 Samuel 24:1',
    secondaryReference: '1 Crónicas 21:1',
    title: '¿Dios o Satanás incitó a David a levantar el censo?',
    quote:
      'Volvió a encenderse la ira de Jehová contra Israel, e incitó a David contra ellos a que dijese: Ve, haz un censo de Israel y de Judá.',
    secondaryQuote:
      'Pero Satanás se levantó contra Israel, e incitó a David a que hiciese censo de Israel.',
    criticalSummary:
      'Dos libros históricos narran exactamente el mismo episodio atribuido en un caso a la ira de Dios y en el otro a la acción de Satanás.',
    dailyMessage:
      '¿Fue Dios o fue Satanás quien empujó a David a ordenar el censo que desató una plaga? Dos libros paralelos dan respuestas opuestas.',
    scholarlyAnalysis:
      'En 2 Samuel (redactado más tempranamente), Dios es la causa directa tanto del bien como de las pruebas funestas. Siglos después, durante el período persa (siglo IV a. C.), el autor de Crónicas reescribió la historia bajo influencia del dualismo zoroástrico y halló teológicamente inaceptable que Dios indujera al pecado y luego castigara al pueblo con una peste de 70 000 muertos, transfiriendo la agencia a «Satán».',
    historicalContext:
      'Este cruce textual es una de las pruebas más elocuentes de la evolución interna del concepto del mal y de la figura de Satanás dentro del canon hebreo.',
    translationNote: 'Reina-Valera 1960 · En 1 Crónicas 21:1 aparece sin artículo definido (שָׂטָן, Satán).',
  },
  {
    id: 'exodo-21-20',
    folio: 'FOL. 05',
    category: 'controvertido',
    categoryLabel: 'Controvertido',
    testament: 'Antiguo Testamento',
    book: 'Éxodo',
    reference: 'Éxodo 21:20–21',
    title: 'Impunidad ante la paliza a personas esclavizadas por ser propiedad',
    quote:
      'Y si alguno hiriere a su siervo o a su sierva con vara, y muriere bajo su mano, será castigado; mas si sobreviviere por un día o dos, no será castigado, porque es de su dinero.',
    criticalSummary:
      'El Código de la Alianza exime de sanción al propietario si la persona esclavizada sobrevive al menos veinticuatro o cuarenta y ocho horas tras la golpiza.',
    scholarlyAnalysis:
      'Lejos de prohibir la esclavitud o proteger plenamente la integridad física de las personas esclavizadas, la norma jurídica legitima el castigo corporal severo y reduce el valor de la víctima a su estatus patrimonial («porque su plata es»).',
    historicalContext:
      'El Código de la Alianza (Éxodo 20:22–23:33) comparte paralelismos estructurales con el Código de Hammurabi y otras compilaciones mesopotámicas del segundo y primer milenio a. C., donde las leyes diferenciaban la pena según la condición libre o servil.',
    translationNote: 'Reina-Valera 1960 · Hebreo: כִּי כַסְפּוֹ הוּא (ki kaspo hu, «porque dinero suyo es»).',
  },
  {
    id: '1-reyes-7-23',
    folio: 'FOL. 06',
    category: 'erroneo',
    categoryLabel: 'Erróneo',
    testament: 'Antiguo Testamento',
    book: '1 Reyes',
    reference: '1 Reyes 7:23',
    title: 'Aproximación geométrica imprecisa del número pi como 3 exacto',
    quote:
      'Hizo fundir asimismo un mar de diez codos de un lado al otro, perfectamente redondo; su altura era de cinco codos, y lo ceñía alrededor un cordón de treinta codos.',
    criticalSummary:
      'Un recipiente circular («perfectamente redondo») de 10 codos de diámetro tendría una circunferencia de 31,416 codos, no de 30.',
    scholarlyAnalysis:
      'La relación circunferencia/diámetro descrita equivale exactamente a 30 / 10 = 3. Aunque los matemáticos babilónicos y egipcios ya manejaban aproximaciones más precisas (3,125 y 3,16 respectivamente) mil años antes de la redacción de Reyes, el texto emplea un redondeo entero elemental incompatible con una circunferencia perfecta.',
    historicalContext:
      'Algunos comentaristas apologéticos han sugerido que el diámetro se medía desde el borde exterior y la circunferencia en el interior de un grosor de un palmo; sin embargo, el texto hebreo describe un estanque «redondo en derredor» sin indicar tal distinción métrica.',
    translationNote: 'Reina-Valera 1960 · Paralelo idéntico en 2 Crónicas 4:2.',
  },
  {
    id: 'mateo-27-vs-hechos-1',
    folio: 'FOL. 07',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Nuevo Testamento',
    book: 'Mateo / Hechos',
    reference: 'Mateo 27:5–7',
    secondaryReference: 'Hechos 1:18',
    title: 'Dos versiones incompatibles sobre la muerte de Judas Iscariote',
    quote:
      'Y arrojando las piezas de plata en el templo, salió, y fue y se ahorcó. Los principales sacerdotes, tomando las piezas de plata, dijeron... Y después de consultar, compraron con ellas el campo del alfarero.',
    secondaryQuote:
      'Este, pues, con el salario de su iniquidad adquirió un campo, y cayendo de cabeza, se reventó por la mitad, y todas sus entrañas se derramaron.',
    criticalSummary:
      'Divergencia en cuatro elementos clave: quién compra el campo, qué sucede con el dinero, cómo muere Judas y por qué el lugar se llama Campo de Sangre.',
    dailyMessage:
      '¿Se ahorcó Judas tras devolver las monedas o compró un terreno y murió al caer? Mateo y Hechos relatan finales incompatibles.',
    scholarlyAnalysis:
      'En Mateo, Judas devuelve el dinero, muere por suicidio (ahorcamiento) y los sacerdotes compran el terreno para sepultar extranjeros. En Hechos (atribuido a Lucas), el propio Judas compra el campo y sufre una caída mortal que provoca el estallido de su abdomen, explicando el nombre «Acéldama» por su propia sangre derramada.',
    historicalContext:
      'Los intentos posteriores de armonización —suponer que la soga se rompió tras hincharse el cadáver— no aparecen en ninguno de los dos relatos originales del Nuevo Testamento y contradicen la compra directa efectuada por Judas en Hechos.',
    translationNote: 'Reina-Valera 1960 · Griego en Hechos: πρηνὴς γενόμενος (prenes genomenos, «cayendo de bruces/cabeza»).',
  },
  {
    id: 'salmo-137-8',
    folio: 'FOL. 08',
    category: 'controvertido',
    categoryLabel: 'Controvertido',
    testament: 'Antiguo Testamento',
    book: 'Salmos',
    reference: 'Salmos 137:8–9',
    title: 'Bienaventuranza al exterminio de infantes babilonios',
    quote:
      'Hija de Babilonia la desolada, bienaventurado el que te diere el pago de lo que tú nos hiciste. Dichoso el que tomare y estrellare tus niños contra la peña.',
    criticalSummary:
      'Uno de los salmos más célebres de la liturgia concluye con una bendición explícita hacia quien asesine lactantes contra las rocas.',
    scholarlyAnalysis:
      'Los «salmos imprecatorios» expresan la furia traumática de la comunidad exiliada tras la destrucción de Jerusalén en 587 a. C. Sin embargo, el hecho de que la invocación a la venganza infantil figure como palabra inspirada bajo la fórmula «dichoso» («ashré») ha generado profundo rechazo ético y omisión deliberada en múltiples leccionarios litúrgicos modernos.',
    historicalContext:
      'El estrellamiento de infantes era una práctica brutal de guerra documentada en relieves asirios y en otros textos proféticos bíblicos (Isaías 13:16; Oseas 13:16).',
    translationNote: 'Reina-Valera 1960 · Hebreo: עֹלָלַיִךְ (olalayik, «tus lactantes / niños pequeños»).',
  },
  {
    id: 'levitico-11-20',
    folio: 'FOL. 09',
    category: 'erroneo',
    categoryLabel: 'Erróneo',
    testament: 'Antiguo Testamento',
    book: 'Levítico',
    reference: 'Levítico 11:20–23',
    title: 'Insectos voladores descritos como cuadrúpedos',
    quote:
      'Todo insecto alado que anduviere sobre cuatro patas, tendréis en abominación. Pero esto comeréis de todo insecto alado que anda sobre cuatro patas, que tuviere piernas además de sus patas para saltar con ellas sobre la tierra.',
    criticalSummary:
      'El texto clasifica repetidamente a los insectos alados (langostas, saltamontes, grillos) como animales que caminan sobre cuatro patas.',
    scholarlyAnalysis:
      'Todos los insectos pertenecientes a la clase Insecta poseen seis patas articuladas (hexápodos). En las langostas y saltamontes, el par posterior está hipertrofiado para el salto, lo que llevó al autor antiguo a considerar las cuatro patas delanteras como «patas para andar» y las dos traseras como un apéndice separado («piernas además de sus patas»).',
    historicalContext:
      'Pese a intentar justificar el texto por la función locomotora, la fórmula literal «todo insecto alado que anda sobre cuatro patas» es zoológicamente inexacta y obligó a traducciones modernas (como la NVI) a suavizar la expresión hacia «cuatro extremidades».',
    translationNote: 'Reina-Valera 1960 · Hebreo: הֹלֵךְ עַל־אַרְבַּע (holek al-arba, «que anda sobre cuatro»).',
  },
  {
    id: 'exodo-33-20-vs-33-11',
    folio: 'FOL. 10',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Antiguo Testamento',
    book: 'Éxodo / Génesis',
    reference: 'Éxodo 33:20',
    secondaryReference: 'Éxodo 33:11 · Génesis 32:30',
    title: 'Imposibilidad mortal de ver a Dios frente a encuentros cara a cara',
    quote:
      'Dijo más: No podrás ver mi rostro; porque no me verá hombre, y vivirá.',
    secondaryQuote:
      'Y hablaba Jehová a Moisés cara a cara, como habla cualquiera a su compañero... Y llamó Jacob el nombre de aquel lugar, Peniel; porque dijo: Vi a Dios cara a cara, y fue librada mi alma.',
    criticalSummary:
      'Dentro del mismo capítulo 33 de Éxodo coexisten dos afirmaciones antitéticas separadas por apenas nueve versículos.',
    dailyMessage:
      'En el mismo capítulo de Éxodo se afirma primero que Moisés hablaba con Dios cara a cara y, nueve versos después, que nadie puede ver su rostro y vivir.',
    scholarlyAnalysis:
      'Éxodo 33 reúne fragmentos de tradiciones contradictorias sobre la visibilidad de Yahvé: una teología más primitiva admitía encuentros físicos y diálogo cara a cara (Moisés en Éxodo 33:11, los setenta ancianos en Éxodo 24:9–11, Jacob en Peniel), mientras una redacción posterior enfatizó la trascendencia invisible de Dios para evitar el antropomorfismo.',
    historicalContext:
      'El Nuevo Testamento heredó esta tensión al declarar en Juan 1:18 y 1 Timoteo 6:16 que «a Dios nadie le vio jamás», contradiciendo las múltiples teofanías directas del Antiguo Testamento.',
    translationNote: 'Reina-Valera 1960 · Hebreo: פָּנִים אֶל־פָּנִים (panim el-panim, «rostro a rostro»).',
  },
  {
    id: 'numeros-31-17',
    folio: 'FOL. 11',
    category: 'controvertido',
    categoryLabel: 'Controvertido',
    testament: 'Antiguo Testamento',
    book: 'Números',
    reference: 'Números 31:17–18',
    title: 'Ejecución de prisioneros madianitas y apropiación de niñas vírgenes',
    quote:
      'Matad, pues, ahora a todos los varones de entre los niños; matad también a toda mujer que haya conocido varón carnalmente. Pero a todas las niñas entre las mujeres, que no hayan conocido varón, las dejaréis con vida para vosotros.',
    criticalSummary:
      'Tras una campaña militar, Moisés reprende a los oficiales por haber dejado con vida a las mujeres y ordena ejecutar a niños y madres, conservando solo a las jóvenes vírgenes.',
    scholarlyAnalysis:
      'Historiadores y expertos en derecho humanitario señalan que el pasaje describe explícitamente la aniquilación selectiva de población civil no combatiente y el reparto de menores de edad como botín («treinta y dos mil personas en cuanto a mujeres que no habían conocido varón», v. 35), presentando severos dilemas morales para toda lectura literal.',
    historicalContext:
      'La mayoría de los historiadores críticos consideran Números 31 un texto tardío de la tradición sacerdotal (post-exílico) que proyecta ideales de pureza ritual y separación étnica sobre una campaña legendaria en Transjordania.',
    translationNote: 'Reina-Valera 1960 · El versículo 40 asigna incluso un «tributo para Jehová» de 32 personas.',
  },
  {
    id: 'lucas-2-1-censo',
    folio: 'FOL. 12',
    category: 'erroneo',
    categoryLabel: 'Erróneo',
    testament: 'Nuevo Testamento',
    book: 'Lucas',
    reference: 'Lucas 2:1–2',
    title: 'Anacronismo histórico del censo imperial bajo Cirenio y Herodes',
    quote:
      'Aconteció en aquellos días, que se promulgó un edicto de parte de Augusto César, que todo el mundo fuese empadronado. Este primer censo se hizo siendo Cirenio gobernador de Siria.',
    criticalSummary:
      'Lucas sitúa el nacimiento de Jesús bajo Herodes el Grande (1:5) y simultáneamente durante el censo de Cirenio, separados históricamente por diez años.',
    scholarlyAnalysis:
      'Tres hechos históricos bien documentados (Flavio Josefo, Tácito, registros romanos) chocan con este relato: 1) Herodes el Grande murió en el 4 a. C., mientras Publio Sulpicio Quirino (Cirenio) asumió el gobierno de Siria y dirigió su célebre censo en el 6 d. C.; 2) No existe registro alguno de un censo simultáneo de «todo el imperio» bajo Augusto; 3) Ningún censo romano obligaba a desplazarse a la ciudad de un ancestro de mil años atrás.',
    historicalContext:
      'Tanto Mateo como Lucas perseguían explicar teológicamente cómo Jesús de Nazaret (Galilea) habría nacido en Belén de Judea para cumplir la profecía de Miqueas 5:2, recurriendo a recursos narrativos incompatibles entre sí.',
    translationNote: 'Reina-Valera 1960 · Griego: ἀπογραφὴ πρώτη (apografe prote, «primer empadronamiento»).',
  },
  {
    id: 'marcos-15-vs-juan-19',
    folio: 'FOL. 13',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Nuevo Testamento',
    book: 'Marcos / Juan',
    reference: 'Marcos 15:25',
    secondaryReference: 'Juan 19:14–16',
    title: 'Discrepancia de tres horas en el momento de la crucifixión',
    quote:
      'Era la hora tercera cuando le crucificaron.',
    secondaryQuote:
      'Era la preparación de la pascua, y como la hora sexta. Entonces dijo a los judíos: ¡He aquí vuestro Rey!... Así que entonces lo entregó a ellos para que fuese crucificado.',
    criticalSummary:
      'Marcos afirma que Jesús ya estaba clavado en la cruz a las 9:00 de la mañana; Juan sostiene que al mediodía aún seguía ante el tribunal de Pilato.',
    dailyMessage:
      '¿A qué hora fue crucificado Jesús? Entre el Evangelio de Marcos y el de Juan hay tres horas completas de diferencia.',
    scholarlyAnalysis:
      'En el cómputo horario antiguo del Mediterráneo, el día comenzaba al amanecer (~6:00 a. m.): la hora tercera corresponde a las 9:00 a. m. y la hora sexta al mediodía (12:00 m.). Además, Marcos 15:33 indica que a la hora sexta cayó oscuridad sobre la tierra tras llevar Jesús tres horas crucificado, mientras en Juan apenas comienza la sentencia a esa misma hora.',
    historicalContext:
      'La cronología del Evangelio de Juan fue ajustada por motivos teológicos: presenta la muerte de Jesús coincidiendo exactamente con la tarde en que se sacrificaban los corderos pascuales en el Templo (14 de Nisán), mientras los sinópticos sitúan la Última Cena como la cena pascual ya celebrada.',
    translationNote: 'Reina-Valera 1960 · Griego: ὥρα τρίτη (hora tercera) frente a ὥρα ὡς ἕκτη (cerca de la hora sexta).',
  },
  {
    id: 'mateo-13-31',
    folio: 'FOL. 14',
    category: 'erroneo',
    categoryLabel: 'Erróneo',
    testament: 'Nuevo Testamento',
    book: 'Mateo',
    reference: 'Mateo 13:31–32',
    title: 'La semilla de mostaza descrita como la más pequeña de toda la tierra',
    quote:
      'El reino de los cielos es semejante al grano de mostaza, que un hombre tomó y sembró en su campo; el cual a la verdad es la más pequeña de todas las semillas; pero cuando ha crecido, es la mayor de las hortalizas, y se hace árbol.',
    criticalSummary:
      'Ni la semilla de mostaza negra es la más pequeña en botánica, ni la planta se convierte biológicamente en un árbol.',
    scholarlyAnalysis:
      'La semilla de *Brassica nigra* mide entre 1 y 2 milímetros, siendo visiblemente mayor que las semillas del tabaco, la amapola, el ciprés o las orquídeas tropicales (que pesan microgramos y parecen polvo). Asimismo, la mostaza es una hierba anual que alcanza entre 1,5 y 3 metros, nunca una especie arbórea leñosa capaz de alojar nidos estables.',
    historicalContext:
      'En el judaísmo palestino del siglo I, «pequeño como un grano de mostaza» funcionaba como proverbio popular hiperbólico para referirse a lo diminuto en el ámbito agrícola local, no como tratado botánico universal, aunque la formulación categórica «de todas las semillas» (literalmente «pantón ton spermaton») resulta errónea en sentido estricto.',
    translationNote: 'Reina-Valera 1960 · Paralelo en Marcos 4:31: «más pequeña que todas las semillas que hay en la tierra».',
  },
  {
    id: 'deuteronomio-21-18',
    folio: 'FOL. 15',
    category: 'controvertido',
    categoryLabel: 'Controvertido',
    testament: 'Antiguo Testamento',
    book: 'Deuteronomio',
    reference: 'Deuteronomio 21:18–21',
    title: 'Pena capital por lapidación para el hijo desobediente',
    quote:
      'Si alguno tuviere un hijo contumaz y rebelde, que no obedeciere a la voz de su padre ni a la voz de su madre... Entonces todos los hombres de su ciudad lo apedrearán, y morirá; así quitarás el mal de en medio de ti.',
    criticalSummary:
      'La ley deuteronómica autoriza a los padres a entregar a su hijo rebelde ante los ancianos para que sea ejecutado por lapidación comunitaria.',
    scholarlyAnalysis:
      'Aunque el derecho rabínico posterior en el Talmud (Tratado Sanedrín 71a) impuso tantas restricciones imposibles que declaró que «nunca existió ni existirá un hijo rebelde condenado», el texto bíblico primario establece sin ambigüedades la pena de muerte por insubordinación filial y glotonería.',
    historicalContext:
      'Esta norma ilustra el traslado de la antigua autoridad patriarcal absoluta (*patria potestas*, donde el padre decidía sobre vida y muerte dentro del hogar) hacia un tribunal cívico de ancianos en la puerta de la ciudad.',
    translationNote: 'Reina-Valera 1960 · Hebreo: בֵּן סוֹרֵר וּמוֹרֶה (ben sorer umoreh, «hijo obstinado y rebelde»).',
  },
  {
    id: 'marcos-2-26-abiatar',
    folio: 'FOL. 16',
    category: 'erroneo',
    categoryLabel: 'Erróneo',
    testament: 'Nuevo Testamento',
    book: 'Marcos',
    reference: 'Marcos 2:25–26',
    title: 'Confusión histórica entre los sumos sacerdotes Abiatar y Ahimelec',
    quote:
      '¿Nunca leísteis lo que hizo David cuando tuvo necesidad, y sintió hambre, él y los que con él estaban; cómo entró en la casa de Dios, siendo Abiatar sumo sacerdote, y comió los panes de la proposición?',
    criticalSummary:
      'El Evangelio de Marcos pone en boca de Jesús el nombre de Abiatar como sumo sacerdote en el episodio de Nob, cuando en 1 Samuel 21 quien ejercía el cargo era su padre Ahimelec.',
    scholarlyAnalysis:
      'En 1 Samuel 21:1–6, David acude a Nob y recibe los panes sagrados de manos del sacerdote Ahimelec. Poco después Saúl ordena masacrar a Ahimelec y a los sacerdotes de Nob, y únicamente su hijo Abiatar logra escapar para unirse a David (1 Samuel 22:20), llegando a ser sumo sacerdote años más tarde.',
    historicalContext:
      'Resulta altamente revelador que los autores posteriores de Mateo (12:3–4) y Lucas (6:3–4), quienes copiaron el texto de Marcos, omitieran deliberadamente la frase «siendo Abiatar sumo sacerdote» al percatarse de la inexactitud histórica.',
    translationNote: 'Reina-Valera 1960 · Griego: ἐπὶ Ἀβιάθαρ ἀρχιερέως («en tiempos del sumo sacerdote Abiatar»).',
  },
  {
    id: '2-samuel-24-9-vs-1-cronicas-21-5',
    folio: 'FOL. 17',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Antiguo Testamento',
    book: '2 Samuel / 1 Crónicas',
    reference: '2 Samuel 24:9',
    secondaryReference: '1 Crónicas 21:5',
    title: 'Divergencia de cientos de miles de soldados en el censo de David',
    quote:
      'Y Joab dio el censo del pueblo al rey; y fueron los de Israel ochocientos mil hombres fuertes que sacaban espada, y los de Judá quinientos mil hombres.',
    secondaryQuote:
      'Y Joab dio la suma del censo del pueblo a David. Y había en todo Israel un millón cien mil que sacaban espada, y en Judá cuatrocientos setenta mil hombres que sacaban espada.',
    criticalSummary:
      'Diferencia de 300 000 combatientes en Israel y 30 000 en Judá respecto al mismo conteo militar dirigido por el general Joab.',
    dailyMessage:
      'Un mismo recuento militar ordenado por el rey David arroja cifras con 300 000 soldados de diferencia según el libro que se lea.',
    scholarlyAnalysis:
      'Los dos libros difieren simultáneamente en ambos contingentes (800 000 vs. 1 100 000 para Israel; 500 000 vs. 470 000 para Judá). Por si fuera poco, las estimaciones demográficas arqueológicas para Judá e Israel en el siglo X a. C. sitúan la población total —incluyendo mujeres, niños y ancianos— muy por debajo de un millón de habitantes.',
    historicalContext:
      'El cronista tendía sistemáticamente a magnificar las cifras militares del reino davídico para exaltar la grandeza pasada de la monarquía unida frente a la pequeñez de la provincia persa de Yehud en su propia época.',
    translationNote: 'Reina-Valera 1960 · Diferencia neta de 270 000 guerreros entre ambos registros.',
  },
  {
    id: '1-timoteo-2-11',
    folio: 'FOL. 18',
    category: 'controvertido',
    categoryLabel: 'Controvertido',
    testament: 'Nuevo Testamento',
    book: '1 Timoteo',
    reference: '1 Timoteo 2:11–14',
    title: 'Prohibición de la enseñanza femenina y culpa primigenia atribuida a Eva',
    quote:
      'La mujer aprenda en silencio, con toda sujeción. Porque no permito a la mujer enseñar, ni ejercer dominio sobre el hombre, sino estar en silencio. Porque Adán fue formado primero, después Eva; y Adán no fue engañado, sino que la mujer, siendo engañada, incurrió en transgresión.',
    criticalSummary:
      'El texto veta a las mujeres ejercer autoridad docente o eclesial basándose en una primacía cronológica masculina y en culpar exclusivamente a Eva por el engaño.',
    scholarlyAnalysis:
      'Este pasaje contrasta frontalmente con las epístolas paulinas auténticas (como Gálatas 3:28 o Romanos 16, donde Pablo elogia a Febe como diaconisa y a Junia como «muy estimada entre los apóstoles»). Por su vocabulario, estructura eclesiástica tardía y postura patriarcal, la mayoría de los biblistas contemporáneos consideran 1 Timoteo una carta pseudoepigráfica escrita décadas después de la muerte de Pablo.',
    historicalContext:
      'Además de sostener la subordinación institucional de la mujer durante siglos, la afirmación de que «Adán no fue engañado» entra en tensión teológica con Romanos 5:12, donde el propio Pablo atribuye la entrada del pecado al mundo a «un hombre» (Adán).',
    translationNote: 'Reina-Valera 1960 · Griego: οὐδὲ αὐθεντεῖν ἀνδρός («ni ejercer autoridad/dominio sobre el varón»).',
  },
  {
    id: 'genesis-1-11-sol',
    folio: 'FOL. 19',
    category: 'erroneo',
    categoryLabel: 'Erróneo',
    testament: 'Antiguo Testamento',
    book: 'Génesis',
    reference: 'Génesis 1:11–16',
    title: 'Plantas fotosintéticas y días alternos antes de la creación del Sol',
    quote:
      'Después dijo Dios: Produzca la tierra hierba verde, hierba que dé semilla; árbol de fruto que dé fruto según su género... Y fue la tarde y la mañana el día tercero. Dijo luego Dios: Haya lumbreras en la expansión de los cielos... E hizo Dios las dos grandes lumbreras... Y fue la tarde y la mañana el día cuarto.',
    criticalSummary:
      'La Tierra produce flora completa y transcurren tres ciclos de tarde y mañana antes de que existan el Sol, la Luna y las estrellas.',
    scholarlyAnalysis:
      'Desde la astrofísica y la biología evolutiva, es inviable la existencia de ciclos solares diurnos/nocturnos, estabilidad térmica orbital ni fotosíntesis vegetal compleja previa a la formación de nuestra estrella. El Sol precede en aproximadamente 40 millones de años a la Tierra y en más de 4 000 millones de años a las plantas vasculares terrestres.',
    historicalContext:
      'Esta secuencia responde a una polémica teológica sacerdotal contra las religiones astrales babilónicas: al situar al Sol y la Luna en el cuarto día y llamarlos simplemente «lumbreras» sin nombrarlos, el autor los degrada de deidades cósmicas a meras lámparas creadas.',
    translationNote: 'Reina-Valera 1960 · Hebreo: מְאֹרֹת (me’orot, «luminarias o lámparas»).',
  },
  {
    id: 'mateo-1-16-vs-lucas-3-23',
    folio: 'FOL. 20',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Nuevo Testamento',
    book: 'Mateo / Lucas',
    reference: 'Mateo 1:6–16',
    secondaryReference: 'Lucas 3:23–31',
    title: 'Dos genealogías divergentes para el linaje de José desde David',
    quote:
      'El rey David engendró a Salomón... y Jacob engendró a José, marido de María, de la cual nació Jesús, llamado el Cristo.',
    secondaryQuote:
      'Jesús mismo al comenzar su ministerio era como de treinta años, hijo, según se creía, de José, hijo de Elí... hijo de Matat, hijo de Leví... hijo de Natán, hijo de David.',
    criticalSummary:
      'El abuelo paterno de Jesús se llama Jacob en Mateo y Elí en Lucas; las líneas se bifurcan inmediatamente después de David por dos hijos distintos (Salomón y Natán).',
    dailyMessage:
      'Ni siquiera los abuelos de Jesús coinciden entre Mateo y Lucas: sus dos árboles genealógicos trazan nombres y ramas reales distintas.',
    scholarlyAnalysis:
      'Entre David y José, Mateo contabiliza 28 generaciones mientras Lucas enumera 42, coincidiendo prácticamente solo en dos nombres (Salatiel y Zorobabel). Ninguno de los dos evangelistas afirma que la lista de Lucas pertenezca a María: ambos declaran explícitamente trazar la ascendencia de José.',
    historicalContext:
      'Cada autor construyó la genealogía con una agenda teológica propia: Mateo agrupa tres series simbólicas de catorce generaciones conectando a Jesús con los reyes de Judá (Salomón) y Abraham; Lucas remonta hasta Adán y Dios para subrayar el alcance universal de la salvación.',
    translationNote: 'Reina-Valera 1960 · Ambas genealogías resultan paradójicas al sostener simultáneamente la concepción virginal sin paternidad biológica de José.',
  },
  {
    id: 'mateo-27-9-jeremias',
    folio: 'FOL. 21',
    category: 'erroneo',
    categoryLabel: 'Erróneo',
    testament: 'Nuevo Testamento',
    book: 'Mateo',
    reference: 'Mateo 27:9–10',
    title: 'Cita profética atribuida a Jeremías procedente de Zacarías',
    quote:
      'Entonces se cumplió lo dicho por el profeta Jeremías, cuando dijo: Y tomaron las treinta piezas de plata, precio del apreciado, según precio puesto por los hijos de Israel; y las dieron para el campo del alfarero, como me ordenó el Señor.',
    criticalSummary:
      'El evangelista cita un pasaje que no existe en el libro de Jeremías, sino en Zacarías 11:12–13.',
    scholarlyAnalysis:
      'En ningún capítulo del profeta Jeremías aparece la mención a las «treinta piezas de plata» ni al «precio del apreciado». El oráculo citado pertenece inequívocamente a Zacarías 11:12–13 («Y pesaron por mi salario treinta piezas de plata... y las eché en la casa de Jehová al tesorero/alfarero»).',
    historicalContext:
      'El error de atribución era tan evidente para los propios copistas cristianos antiguos que varios manuscritos medievales tardíos y versiones como la Peshitta siríaca intentaron corregir el texto eliminando el nombre «Jeremías» y dejando solo «el profeta», aunque los códices más antiguos (Sinaítico, Vaticano) conservan claramente «Jeremías».',
    translationNote: 'Reina-Valera 1960 · Texto de referencia real: Zacarías 11:12–13.',
  },
  {
    id: '1-samuel-15-3',
    folio: 'FOL. 22',
    category: 'controvertido',
    categoryLabel: 'Controvertido',
    testament: 'Antiguo Testamento',
    book: '1 Samuel',
    reference: '1 Samuel 15:2–3',
    title: 'Mandato de exterminio total (hérem) contra el pueblo amalecita',
    quote:
      'Así ha dicho Jehová de los ejércitos: Yo castigaré lo que hizo Amalec a Israel al oponérsele en el camino cuando subía de Egipto. Ve, pues, y hiere a Amalec, y destruye todo lo que tiene, y no te apiades de él; mata a hombres, mujeres, niños, y aun los de pecho, vacas, ovejas, camellos y asnos.',
    criticalSummary:
      'Se ordena al rey Saúl ejecutar un genocidio retrospectivo —sin distinguir combatientes ni lactantes— por una agresión atribuida a sus ancestros siglos atrás.',
    scholarlyAnalysis:
      'La institución del «hérem» (consagración al exterminio absoluto) constituye uno de los problemas teológicos y éticos más graves de la Biblia hebrea. Además de ordenar la muerte de «niños y aun los de pecho», el texto señala posteriormente que el pecado de Saúl por el cual pierde el trono no fue la matanza, sino haber perdonado la vida del rey Agag y conservado el mejor ganado.',
    historicalContext:
      'La estela del rey Mesha de Moab (siglo IX a. C.) demuestra que la práctica del «hérem» hacia los enemigos derrotados era una ideología bélica compartida por varios reinos levantinos de la Edad del Hierro en nombre de sus deidades nacionales.',
    translationNote: 'Reina-Valera 1960 · Hebreo: וְהַחֲרַמְתֶּם (vehaharamtem, «y consagraréis al exterminio / anatema»).',
  },
  {
    id: 'genesis-6-vs-7-arca',
    folio: 'FOL. 23',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Antiguo Testamento',
    book: 'Génesis',
    reference: 'Génesis 6:19–20',
    secondaryReference: 'Génesis 7:2–3',
    title: '¿Dos ejemplares o siete parejas de animales limpios en el arca?',
    quote:
      'Y de todo lo que vive, de toda carne, dos de cada especie meterás en el arca, para que tengan vida contigo; macho y hembra serán.',
    secondaryQuote:
      'De todo animal limpio tomarás siete parejas, macho y su hembra; mas de los animales que no son limpios, una pareja, el macho y su hembra. También de las aves de los cielos, siete parejas, macho y hembra.',
    criticalSummary:
      'Mandato sucesivo de introducir una sola pareja de toda especie sin distinción ritual frente a siete parejas de animales limpios y aves.',
    dailyMessage:
      '¿Entraron al arca de Noé dos ejemplares de cada animal o siete parejas de los animales limpios? Génesis da ambas instrucciones seguidas.',
    scholarlyAnalysis:
      'Esta inconsistencia marca con precisión quirúrgica las costuras entre las dos fuentes entrelazadas dentro del relato bíblico del Diluvio. La fuente Sacerdotal (Génesis 6:19–20) desconoce la distinción levítica entre animales limpios e inmundos antes de Moisés y prescribe siempre una pareja; la fuente Yahvista (Génesis 7:2–3) requiere siete parejas de limpios para que Noé pueda ofrecer holocaustos de gratitud al bajar del arca (8:20) sin extinguir la especie.',
    historicalContext:
      'De forma paralela, ambos estratos del relato del Diluvio también se contradicen en la duración exacta de las aguas (40 días de lluvia en 7:12 frente a 150 días de prevalencia en 7:24).',
    translationNote: 'Reina-Valera 1960 · Hebreo: שִׁבְעָה שִׁבְעָה (shiv‘ah shiv‘ah, «de siete en siete»).',
  },
  {
    id: 'jueces-11-30-jefte',
    folio: 'FOL. 24',
    category: 'controvertido',
    categoryLabel: 'Controvertido',
    testament: 'Antiguo Testamento',
    book: 'Jueces',
    reference: 'Jueces 11:30–39',
    title: 'El voto de Jefté y el holocausto humano de su única hija',
    quote:
      'Y Jefté hizo voto a Jehová, diciendo: Si entregares a los amonitas en mis manos, cualquiera que saliere de las puertas de mi casa a recibirme... será de Jehová, y lo ofreceré en holocausto... Pasados los dos meses volvió a su padre, quien hizo de ella conforme al voto que había hecho.',
    criticalSummary:
      'Un juez ungido por el espíritu de Yahvé promete un sacrificio humano tras la batalla y acaba inmolando a su propia hija virgen sin intervención divina que la salve.',
    scholarlyAnalysis:
      'A diferencia del episodio de Abraham e Isaac en Génesis 22 —donde un ángel detiene el cuchillo—, en el caso de Jefté no ocurre ninguna intercesión celestial y el verbo «holocausto» (olah, ofrenda ígnea totalmente consumida) aparece seguido del cumplimiento literal «hizo de ella conforme al voto». El texto tampoco formula condena explícita contra el acto.',
    historicalContext:
      'Comentaristas medievales como David Kimhi intentaron reinterpretar el desenlace como reclusión perpétua en celibato; sin embargo, estudios filológicos modernos señalan que el llanto de la joven «por su virginidad» y la conmemoración anual de cuatro días reflejan el recuerdo de sacrificios humanos en contextos de crisis extrema en el antiguo Israel (cf. 2 Reyes 3:27; Jeremías 7:31).',
    translationNote: 'Reina-Valera 1960 · Hebreo: וְהַעֲלִיתִהוּ עוֹלָה (veha‘alitihu olah, «lo ofreceré como ofrenda quemada»).',
  },
  {
    id: 'mateo-27-32-vs-juan-19-17',
    folio: 'FOL. 25',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Nuevo Testamento',
    book: 'Marcos / Juan',
    reference: 'Marcos 15:21 (cf. Mateo 27:32)',
    secondaryReference: 'Juan 19:17',
    title: '¿Quién cargó la cruz camino al Gólgota: Simón de Cirene o Jesús solo?',
    quote:
      'Y obligaron a uno que pasaba, Simón de Cirene, padre de Alejandro y de Rufo, que venía del campo, a que le llevase la cruz.',
    secondaryQuote:
      'Y él, cargando su cruz, salió al lugar llamado de la Calavera, y en hebreo, Gólgota; y allí le crucificaron.',
    criticalSummary:
      'Los tres evangelios sinópticos afirman que los soldados obligaron a Simón de Cirene a cargar la cruz; el Evangelio de Juan omite a Simón y declara que Jesús la cargó por sí mismo.',
    dailyMessage:
      'Los evangelios sinópticos dicen que Simón de Cirene cargó la cruz hasta el Gólgota; Juan asegura que Jesús salió cargándola él mismo.',
    scholarlyAnalysis:
      'Mientras Mateo, Marcos y Lucas coinciden en que un transeúnte extranjero (Simón de Cirene) fue requisado por la escolta romana para llevar el madero, el cuarto evangelio —escrito décadas después— elimina por completo a Simón. En la cristología del Evangelio de Juan, Jesús mantiene el control soberano de su pasión sin recibir ayuda externa.',
    historicalContext:
      'Muchos sermones y armonizaciones posteriores combinan ambos relatos suponiendo que Jesús cayó en el trayecto y luego Simón lo relevó, pero el texto de Juan no menciona caída ni relevo alguno.',
    translationNote: 'Reina-Valera 1960 · Griego en Juan: βαστάζων ἑαυτῷ τὸν σταυρόν («cargando para sí mismo la cruz»).',
  },
  {
    id: 'lucas-24-vs-hechos-1-ascension',
    folio: 'FOL. 26',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Nuevo Testamento',
    book: 'Lucas / Hechos',
    reference: 'Lucas 24:50–51',
    secondaryReference: 'Hechos 1:3–12',
    title: '¿Ascendió Jesús el mismo domingo de Pascua o cuarenta días después?',
    quote:
      'Y los sacó fuera hasta Betania, y alzando sus manos, los bendijo. Y aconteció que bendiciéndolos, se separó de ellos, y fue llevado arriba al cielo.',
    secondaryQuote:
      'A quienes también, después de haber padecido, se presentó vivo con muchas pruebas indubitables, apareciéndoseles durante cuarenta días... y viéndolo ellos, fue alzado... Entonces volvieron a Jerusalén desde el monte que se llama del Olivar.',
    criticalSummary:
      'El cierre de Lucas sitúa la ascensión en la noche del mismo domingo de resurrección en Betania; el inicio de Hechos (del mismo autor) la traslada cuarenta días después.',
    dailyMessage:
      'Un mismo autor escribió dos libros consecutivos donde sitúa la subida de Jesús al cielo el mismo día de Pascua y, en el siguiente tomo, cuarenta días después.',
    scholarlyAnalysis:
      'En Lucas 24, todos los acontecimientos posteriores a la tumba vacía —Camino a Emaús, aparición en Jerusalén, cena de pescado y ascensión en Betania— transcurren en una secuencia continua durante el mismo primer día de la semana. Al redactar Hechos años más tarde, el autor introduce un esquema simbólico de cuarenta días (paralelo a los 40 días de Moisés o el desierto) antes de Pentecostés.',
    historicalContext:
      'Esta discrepancia cronológica muestra cómo los primeros autores cristianos remodelaban la duración de las apariciones pascuales según sus necesidades litúrgicas y catequéticas.',
    translationNote: 'Reina-Valera 1960 · Ambos libros se atribuyen tradicionalmente al mismo redactor (Lucas-Hechos).',
  },
  {
    id: 'exodo-20-5-vs-ezequiel-18-20',
    folio: 'FOL. 27',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Antiguo Testamento',
    book: 'Éxodo / Ezequiel',
    reference: 'Éxodo 20:5',
    secondaryReference: 'Ezequiel 18:20',
    title: '¿Heredan los hijos la culpa de sus padres o responde cada uno por sí?',
    quote:
      'Porque yo soy Jehová tu Dios, fuerte, celoso, que visito la maldad de los padres sobre los hijos hasta la tercera y cuarta generación de los que me aborrecen.',
    secondaryQuote:
      'El alma que pecare, esa morirá; el hijo no llevará el pecado del padre, ni el padre llevará el pecado del hijo; la justicia del justo será sobre él, y la impiedad del impío será sobre él.',
    criticalSummary:
      'El Decálogo proclama el castigo generacional hasta los tataranietos, mientras el profeta Ezequiel refuta explícitamente la responsabilidad heredada.',
    dailyMessage:
      'El texto de los Diez Mandamientos afirma que Dios castiga la maldad de los padres hasta la cuarta generación; Ezequiel declara exactamente lo contrario.',
    scholarlyAnalysis:
      'La teología antigua israelita operaba bajo la solidaridad tribal: si el patriarca o el rey faltaban al pacto, toda su descendencia sufría el castigo (como ocurre con Acán en Josué 7). Tras la caída de Jerusalén en 587 a. C., los exiliados en Babilonia protestaban sintiendo que pagaban culpas ajenas, por lo que Ezequiel 18 reformó esa doctrina proclamando la responsabilidad moral estrictamente individual.',
    historicalContext:
      'La tensión entre castigo colectivo intergeneracional (Éxodo 34:7; Números 14:18) y justicia individual (Deuteronomio 24:16; Jeremías 31:29–30) refleja uno de los debates teológicos más profundos del Antiguo Testamento.',
    translationNote: 'Reina-Valera 1960 · Hebreo en Éxodo: פֹּקֵד עֲוֺן אָבֹת עַל־בָּנִים («que cobra la iniquidad de padres sobre hijos»).',
  },
  {
    id: '2-samuel-24-24-vs-1-cronicas-21-25',
    folio: 'FOL. 28',
    category: 'contradictorio',
    categoryLabel: 'Contradictorio',
    testament: 'Antiguo Testamento',
    book: '2 Samuel / 1 Crónicas',
    reference: '2 Samuel 24:24',
    secondaryReference: '1 Crónicas 21:25',
    title: '¿Cincuenta siclos de plata o seiscientos siclos de oro por el mismo terreno?',
    quote:
      'Entonces David compró la era y los bueyes por cincuenta siclos de plata.',
    secondaryQuote:
      'Y dio David a Ornán por aquel lugar el peso de seiscientos siclos de oro.',
    criticalSummary:
      'El precio pagado por David para adquirir el futuro emplazamiento del Templo varía en un factor superior a cien veces entre Samuel y Crónicas.',
    dailyMessage:
      'Por el mismo terreno en Jerusalén, 2 Samuel dice que David pagó cincuenta monedas de plata y 1 Crónicas asegura que pagó seiscientas de oro.',
    scholarlyAnalysis:
      'Además de cambiar el metal de plata a oro —cuya proporción de valor en la Antigüedad rondaba entre 10:1 y 13:1—, la cantidad numérica pasa de 50 a 600. En términos reales, la diferencia económica supera las ciento cincuenta veces por la misma transacción descrita con palabras casi idénticas.',
    historicalContext:
      'Al igual que en el recuento de tropas del mismo episodio, el autor de Crónicas eleva desproporcionadamente la suma para dignificar la compra del terreno donde Salomón erigiría el Templo de Jerusalén.',
    translationNote: 'Reina-Valera 1960 · El vendedor recibe el nombre de Arauna en Samuel y Ornán en Crónicas.',
  },
];
