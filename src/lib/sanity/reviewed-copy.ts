// Temporary corrections to the published copy. Remove each pair once the
// corresponding Sanity field is updated. Never replace a subsequent edit.
const corrections = new Map([
  [
    'Evaluaciones certificadas de integridad del talento humano — respaldadas por APA, AIPP y ASIS. Más de una década protegiendo organizaciones ecuatorianas.',
    'Evaluaciones de integridad laboral para empresas en Ecuador, con oficinas en Quito y Guayaquil.',
  ],
  [
    'Nuestros profesionales cuentan con certificaciones internacionales de la American Polygraph Association (APA), la Asociación Internacional de Profesionales en Poligrafía (AIPP) y ASIS International — los mismos estándares que exigen las empresas más exigentes del mundo.',
    'Nuestro equipo realiza pruebas de polígrafo, se encarga de la verificación de antecedentes laborales y aplica el test de integridad AMITAI® Honestidad. También puede solicitar información de estudios de seguridad prelaboral y visitas domiciliarias según las necesidades de su empresa.',
  ],
  [
    'Trabajamos con empresas de todos los sectores: banca y finanzas, logística y transporte, retail, tecnología, salud, manufactura y sector público. Nuestros servicios se adaptan a los requisitos específicos de cada industria — por ejemplo, para empresas con flotas contamos con programas de Seguridad Vial certificados por SETEC, y para entidades financieras aplicamos protocolos reforzados de verificación de antecedentes.',
    'Trabajamos con empresas de banca y finanzas, logística y transporte, comercio, tecnología, salud, manufactura y el sector público. Antes de cotizar, indique el cargo y qué necesita evaluar.',
  ],
  [
    'Test psicométrico AMITAI® Honestidad: mide la propensión a conductas deshonestas, predice rotación y evalúa el perfil de riesgo de candidatos y empleados',
    'Test de integridad laboral AMITAI® Honestidad para empresas en Ecuador. Conozca la aplicación en línea, la interpretación del informe y cómo cotizar para grupos.',
  ],
  [
    'AMITAI® Honestidad es un test psicométrico desarrollado y validado en 16 países que mide la tendencia de candidatos y empleados a involucrarse en actos deshonestos. A diferencia de los tests de personalidad genéricos, fue diseñado exclusivamente para contextos laborales.\n\nGenera datos estadísticos sobre la probabilidad de permanencia del candidato, su actitud ante las normas y su perfil de riesgo en puestos con acceso a información sensible, dinero o posiciones de confianza. Se puede aplicar de forma masiva en línea, haciendo del proceso de selección algo más eficiente y objetivo.',
    'AMITAI® Honestidad es un test de integridad laboral en línea para empresas que evalúan a candidatos o a su personal activo. Ayuda a reconocer actitudes frente a las normas y riesgos como el fraude o el uso indebido de información sensible de la empresa. El informe ofrece a su equipo de talento humano aspectos concretos para profundizar en la entrevista. Conviene interpretar los resultados junto con las referencias laborales y demás datos del proceso de selección. Para cotizar la prueba en Ecuador, indique el número de participantes y en qué fechas desea evaluarlos.',
  ],
  [
    'Mide la probabilidad estadística de permanencia y rotación temprana',
    'Explora la actitud frente al cumplimiento de las normas de trabajo',
  ],
  [
    'Detecta cambios en la conducta del empleado a lo largo del tiempo',
    'Ayuda a identificar riesgos de fraude dentro de la organización',
  ],
  [
    'Compara competencias del candidato con los requisitos específicos del puesto',
    'Permite definir las preguntas de la entrevista laboral según el perfil de riesgo',
  ],
  [
    'Examina capacidad cognitiva y aprendizaje desde múltiples perspectivas',
    'Proporciona información para comparar con las referencias laborales',
  ],
  [
    'Genera recomendaciones accionables para potenciar la retención del talento',
    'Permite la interpretación de resultados con su equipo de talento humano',
  ],
  [
    'Verificación de antecedentes laborales, académicos, judiciales y financieros en Ecuador. Entrega en 3–5 días hábiles. Quito y Guayaquil.',
    'Verifique antecedentes y referencias laborales en Ecuador con Integrity Report. Consulte la validación de títulos, el alcance del informe y la cotización.',
  ],
  [
    'El Integrity Report verifica y corrobora la veracidad de la información judicial, académica, laboral, financiera y de referencia de los candidatos y el personal activo en su organización. Es el primer paso para contratar con certeza.\n\nNuestro equipo cruza datos de múltiples fuentes — registros públicos, bases de datos especializadas y referencias directas — y entrega un informe claro y accionable en 3 a 5 días hábiles.',
    'Integrity Report es un servicio de verificación de antecedentes laborales en Ecuador para empresas que contratan o evalúan personal. Verificamos la experiencia declarada, las referencias laborales y los títulos académicos. Según las necesidades del cargo, la revisión puede incluir información judicial y financiera. El responsable designado recibe un informe confidencial en un plazo de 3 a 5 días hábiles.',
  ],
  [
    'Actúa como agente disuasivo efectivo: los candidatos deshonestos se descartan solos',
    'Contrasta la experiencia laboral declarada con referencias de empleos anteriores',
  ],
  [
    'Previene fraudes internos desde el momento de la incorporación',
    'Ayuda a detectar discrepancias en los datos antes de contratar',
  ],
  [
    'Pruebas poligráficas de preempleo, rutina e investigación interna en Ecuador. Examinadores certificados APA. Resultados objetivos y confidenciales.',
    'Cotice una prueba de polígrafo en Quito o Guayaquil. Compare preempleo, rutina e investigación específica y consulte cómo recibir el informe confidencial.',
  ],
  [
    'El polígrafo es el instrumento más preciso para evaluar la veracidad de un candidato o empleado en situaciones de alta criticidad. Utilizamos tecnología Lafayette de última generación y un equipo de examinadores certificados por la American Polygraph Association (APA) y la AIPP.\n\nRealizamos tres tipos de evaluaciones: pre-empleo (para nuevas contrataciones), de rutina (para personal activo) y específicas (para investigaciones de fraude, robo o fuga de información).',
    'Las pruebas de polígrafo en Quito y Guayaquil ayudan a las empresas a evaluar a candidatos y personal activo. En una evaluación de preempleo se revisan aspectos pertinentes al cargo. Las pruebas de rutina se dirigen al personal en funciones. En una investigación específica, la evaluación se centra en un incidente concreto, como un robo o una fuga de información. La empresa recibe un informe confidencial para contrastar con las demás evidencias del proceso.',
  ],
  [
    'Pruebas poligráficas de preempleo, rutina e investigación específica, aplicadas por examinadores certificados por la APA.',
    'Pruebas poligráficas de preempleo, rutina e investigación específica para empresas y organizaciones en Quito y Guayaquil.',
  ],
  [
    'Examinadores certificados APA e AIPP con más de una década de experiencia en Ecuador',
    'Pruebas a cargo de poligrafistas especializados para empresas en Quito y Guayaquil',
  ],
  [
    'Tecnología Lafayette de última generación que mide factores fisiológicos imperceptibles',
    'Instrumentos Lafayette que permiten registrar los cambios fisiológicos durante la prueba',
  ],
  [
    'Reduce drásticamente el riesgo en contrataciones para puestos críticos',
    'Aporta información adicional al seleccionar personal para cargos críticos',
  ],
  [
    'Actúa como poderoso agente disuasivo en la prevención del fraude interno',
    'Permite abordar un incidente concreto dentro de una investigación interna',
  ],
  [
    'Procedimiento estandarizado que cumple los protocolos internacionales de la APA',
    'Alcance del procedimiento definido según el propósito de cada evaluación',
  ],
  [
    'Sí. En Ecuador, la aplicación del polígrafo está permitida en procesos de preempleo y en investigaciones internas corporativas, siempre que exista consentimiento informado y escrito del evaluado. Nuestros protocolos cumplen con la legislación ecuatoriana vigente y los estándares internacionales de la American Polygraph Association (APA).',
    'Antes de solicitar una prueba, consulte con su asesoría jurídica si procede para el cargo y la finalidad previstos. Revise con el equipo cómo se informa a la persona evaluada, cómo se documenta su consentimiento y qué uso se dará al informe.',
  ],
  [
    'Los informes son entregados exclusivamente al responsable designado por la empresa contratante, mediante canales seguros. Ningún resultado es compartido con terceros sin autorización expresa. Nuestros profesionales están sujetos a estrictos acuerdos de confidencialidad y el manejo de datos cumple con la Ley Orgánica de Protección de Datos Personales del Ecuador.',
    'El informe se dirige al responsable designado por la empresa. Al coordinar la evaluación, confirme el canal de entrega, quién podrá acceder a los resultados y durante cuánto tiempo se conservarán. Para cotizar, evite incluir expedientes o datos personales de candidatos.',
  ],
  [
    'Sí. Además de los procesos de preempleo, aplicamos exámenes poligráficos en investigaciones de fraude, robo, filtración de información, y otras situaciones donde es necesario establecer la verdad dentro de un equipo de trabajo. Esta modalidad también cuenta con protocolos de consentimiento y cumple la misma rigurosidad técnica que los procesos de contratación.',
    'Sí. Las pruebas de rutina se dirigen a personal activo. Si se investiga un incidente concreto, indique el objetivo de la evaluación sin enviar nombres ni detalles sensibles por el formulario. Consulte primero si la prueba es adecuada para el caso.',
  ],
  [
    'AMITAI® es un test psicométrico desarrollado y validado en 16 países para evaluar la propensión a la deshonestidad laboral. A diferencia de los tests de personalidad genéricos, fue diseñado específicamente para contextos corporativos y mide factores de riesgo concretos: tendencia al fraude, robo, falsedad en el historial y actitud ante las normas. Es especialmente útil para puestos con acceso a información sensible, manejo de dinero o posiciones de confianza.',
    'AMITAI® Honestidad es un test de integridad laboral en línea. Explora actitudes ante las normas y situaciones de riesgo en el trabajo. El informe puede orientar la entrevista y debe interpretarse junto con las demás fuentes del proceso de selección.',
  ],
  [
    'Puede contactarnos directamente por WhatsApp, por teléfono o a través del formulario de contacto en este sitio. Le responderemos en un plazo máximo de 24 horas hábiles con una propuesta adaptada a sus necesidades y el tamaño de su empresa.',
    'Indique qué servicio necesita, la ciudad, el número de personas y las fechas previstas. Puede usar el formulario de contacto, el teléfono o WhatsApp. Para esta primera consulta no necesitamos datos de los candidatos.',
  ],
])

export function reviewedCopy(text: string): string
export function reviewedCopy(text?: string): string | undefined
export function reviewedCopy(text?: string) {
  return text ? corrections.get(text) ?? text : text
}
