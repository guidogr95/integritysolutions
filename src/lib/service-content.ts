import type { FaqItemData } from '@/lib/sanity/types'

interface ServiceContent {
  heading: string
  searchTitle: string
  previousTitle: string
  introduction: string
  questions: FaqItemData[]
}

const polygraph: ServiceContent = {
  searchTitle: 'Prueba de polígrafo en Quito y Guayaquil',
  previousTitle: 'Polígrafo Quito y Guayaquil — Certificado APA | Integrity Solutions',
  heading: 'Pruebas poligráficas en Ecuador',
  introduction: 'Cómo coordinar una prueba de polígrafo para su empresa en Quito o Guayaquil.',
  questions: [
    {
      _key: 'modalidades',
      question: '¿Qué tipo de prueba de polígrafo necesita mi empresa?',
      answer: 'La prueba de preempleo está dirigida a candidatos. La de rutina corresponde al personal activo. La prueba específica se centra en un incidente concreto, como una posible fuga de información.',
    },
    {
      _key: 'sedes',
      question: '¿Cómo coordino una cita en Quito o Guayaquil?',
      answer: 'Elija «Ver oficina» en la sede que prefiera para consultar su dirección, mapa y teléfonos. Al llamar, indique la modalidad de la prueba y las fechas previstas para confirmar la disponibilidad.',
    },
    {
      _key: 'duracion',
      question: '¿Cuánto dura una prueba de polígrafo de preempleo?',
      answer: 'Una evaluación de preempleo toma entre 90 y 120 minutos por persona. Si necesita evaluar a varios candidatos, puede solicitar un cronograma para el grupo.',
    },
    {
      _key: 'precio',
      question: '¿Cómo consulto el precio de una prueba de polígrafo?',
      answer: 'Solicite una cotización con la ciudad, la modalidad, el número de personas y las fechas previstas. Para esta consulta inicial puede omitir los nombres y datos personales de los evaluados.',
    },
    {
      _key: 'informe',
      question: '¿Quién recibe los resultados?',
      answer: 'Integrity Solutions entrega un informe confidencial al responsable designado por la empresa contratante.',
    },
  ],
}

const backgroundCheck: ServiceContent = {
  heading: 'Verificación de antecedentes laborales en Ecuador',
  searchTitle: 'Verificación de antecedentes laborales en Ecuador',
  previousTitle: 'Integrity Report — Verificación de Antecedentes Ecuador | Integrity Solutions',
  introduction: 'Qué puede solicitar su empresa con Integrity Report y cómo coordinar la verificación de candidatos o personal activo.',
  questions: [
    {
      _key: 'alcance',
      question: '¿Qué información se verifica con Integrity Report?',
      answer: 'En una verificación de antecedentes laborales (background check), el equipo contrasta la experiencia y las referencias laborales. Si solicita la validación de títulos académicos, indique qué formación requiere el cargo. Confirme en la cotización si corresponde revisar antecedentes judiciales o información financiera.',
    },
    {
      _key: 'entrega',
      question: '¿Cuándo recibe mi empresa el informe?',
      answer: 'El plazo de entrega de Integrity Report es de 3 a 5 días hábiles. El responsable designado recibe un informe confidencial con los resultados de las comprobaciones acordadas. Al cotizar, indique qué datos necesita corroborar para cada perfil.',
    },
    {
      _key: 'cotizacion',
      question: '¿Cómo solicito la verificación de referencias laborales?',
      answer: 'Al pedir una cotización, indique cuántos perfiles necesita verificar, qué información desea corroborar y el plazo previsto. Para esta primera consulta puede omitir los datos personales de los candidatos.',
    },
  ],
}

const honestyTest: ServiceContent = {
  heading: 'AMITAI® Honestidad para selección de personal',
  searchTitle: 'Test de integridad laboral AMITAI® en Ecuador',
  previousTitle: 'AMITAI® Honestidad - Evaluación Psicométrica Laboral',
  introduction: 'Cómo organizar una evaluación de integridad laboral en línea para candidatos o personal activo.',
  questions: [
    {
      _key: 'modalidad',
      question: '¿Se puede aplicar el test de honestidad a varios candidatos?',
      answer: 'Sí. Para cotizar AMITAI® en línea, indique el tamaño del grupo y las fechas previstas. Si recibió una invitación como candidato y necesita ayuda con el acceso, consulte a la empresa que le envió la prueba.',
    },
    {
      _key: 'duracion',
      question: '¿Cuánto tiempo toma completar AMITAI® Honestidad?',
      answer: 'Completar el test en línea toma aproximadamente 45 minutos por persona. Si su proceso incluye otras evaluaciones, consulte el cronograma del grupo.',
    },
    {
      _key: 'diferencias',
      question: '¿En qué se diferencia de la verificación de antecedentes?',
      answer: 'El test de honestidad laboral explora actitudes frente a situaciones de riesgo. Use el informe como apoyo para la entrevista junto con otras fuentes. Integrity Report permite verificar antecedentes y referencias laborales. Pregunte qué módulos incluye su cotización si también necesita evaluar aptitudes o permanencia.',
    },
  ],
}

const services = new Map<string, ServiceContent>([
  ['poligrafo', polygraph],
  ['integrity-report', backgroundCheck],
  ['amitai-honestidad', honestyTest],
])

export function serviceContent(slug: string) {
  return services.get(slug)
}
