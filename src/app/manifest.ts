import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Integrity Solutions',
    short_name: 'Integrity Solutions',
    description:
      'Evaluación de integridad del talento humano en Ecuador. Polígrafo, Integrity Report y AMITAI® Honestidad.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#032D51',
    icons: [
      {
        src: '/icon.png',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
  }
}
