import type { FaqItemData } from '@/lib/sanity/types'

interface ServiceContent {
  heading: string
  introduction: string
  questions: FaqItemData[]
}

const polygraph: ServiceContent = {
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

const services = new Map<string, ServiceContent>([
  ['poligrafo', polygraph],
])

export function serviceContent(slug: string) {
  return services.get(slug)
}
