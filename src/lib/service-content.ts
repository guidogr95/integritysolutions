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
      answer: 'El equipo contrasta la trayectoria laboral y la formación académica con registros y referencias directas. La verificación también puede incluir antecedentes judiciales y financieros según el alcance acordado con su empresa.',
    },
    {
      _key: 'entrega',
      question: '¿Cuándo recibe mi empresa el informe?',
      answer: 'El plazo de entrega de Integrity Report es de 3 a 5 días hábiles. El responsable designado por su empresa recibe el informe confidencial con los resultados de la verificación.',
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
  searchTitle: 'Test de honestidad laboral AMITAI® en Ecuador',
  previousTitle: 'AMITAI® Honestidad - Evaluación Psicométrica Laboral',
  introduction: 'Cómo organizar una evaluación de integridad laboral en línea para candidatos o personal activo.',
  questions: [
    {
      _key: 'modalidad',
      question: '¿Se puede aplicar el test de honestidad a varios candidatos?',
      answer: 'Sí. La modalidad en línea permite organizar evaluaciones para grupos de candidatos. Indique el número de participantes y las fechas previstas al solicitar una cotización.',
    },
    {
      _key: 'duracion',
      question: '¿Cuánto tiempo toma completar AMITAI® Honestidad?',
      answer: 'Completar el test en línea toma aproximadamente 45 minutos por persona. Si su proceso incluye otras evaluaciones, consulte el cronograma del grupo.',
    },
    {
      _key: 'diferencias',
      question: '¿En qué se diferencia de la verificación de antecedentes?',
      answer: 'AMITAI® Honestidad es una evaluación psicométrica de integridad laboral. Integrity Report contrasta información como la experiencia laboral y las referencias del candidato.',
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
