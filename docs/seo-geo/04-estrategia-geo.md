# Estrategia GEO y AEO

## Acceso a información pública

El `robots.txt` publicado y el del build local comparten el mismo grupo general. Permiten Inicio, Contacto y Servicios y reservan `/studio/` y `/api/`. Se probó producción con los identificadores de OAI-SearchBot, Googlebot, Bingbot y PerplexityBot en tres rutas. Las 12 solicitudes devolvieron 200. Es una prueba HTTP con user agents declarados. Las visitas desde IP verificadas y las inclusiones en buscadores y respuestas generativas quedan fuera de esta evidencia. [Robots publicado](https://www.integritysolutions.ec/robots.txt)

| Señal | Operador y finalidad | Estado de esta fase |
| --- | --- | --- |
| `OAI-SearchBot` | OpenAI, descubrimiento para resultados de búsqueda de ChatGPT. | Acceso general conservado. [OpenAI](https://developers.openai.com/api/docs/bots) |
| `GPTBot` | OpenAI, recopilación para entrenamiento. Tiene una directiva independiente. | Política existente conservada. [OpenAI](https://developers.openai.com/api/docs/bots) |
| `Googlebot` | Google Search y sus funciones de búsqueda generativa. | Acceso general conservado. [Google](https://developers.google.com/search/docs/appearance/ai-features) |
| `Google-Extended` | Control de usos de contenido en productos Gemini definidos por Google, incluido entrenamiento. | Política existente conservada. [Google](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers#google-extended) |
| `Bingbot` | Descubrimiento para Bing, índice relevante para Copilot Search. | Acceso general conservado. [Microsoft](https://www.bing.com/webmasters/help/verify-bingbot-2195837f) |
| `PerplexityBot` | Descubrimiento para resultados de Perplexity. | Acceso general conservado. [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |

El HTML de los documentos comerciales ya contiene sus encabezados, contenido principal y enlaces de servicio. Inicio prerenderiza las preguntas del acordeón. Algunas respuestas requieren interacción del usuario para mostrarse y la selección de oficina cambia el panel en cliente. Contacto ofrece una representación en HTML inicial de ambas direcciones. El grafo organiza empresa, oficinas y servicios con identificadores estables. El marcado conserva la jerarquía de las migas que ve el visitante. [Contacto](https://www.integritysolutions.ec/contacto) · [Servicio de Polígrafo](https://www.integritysolutions.ec/servicios/poligrafo) · [Google sobre datos estructurados](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)

## Propuesta editorial para aprobación

Usar respuestas breves al principio de cada bloque y añadir contexto técnico verificable. El editor de cada servicio y un responsable de Operaciones deberían aprobar definiciones, alcance y fuentes. Registrar autor o revisor, referencias, fecha efectiva de revisión y modalidad de atención por sede. Dar prioridad a estas preguntas propias:

- ¿Cuándo corresponde una prueba de preempleo, de rutina o por un incidente específico? Explicar objetivo, requisitos y límites de interpretación.
- ¿Qué fuentes puede revisar un estudio prelaboral en Ecuador y qué recibe la empresa? Distinguir los controles que dependen del cargo, base aplicable y autorizaciones.
- ¿Qué modalidades se atienden en Quito y Guayaquil? Indicar oficina, atención por cita si se confirma y cómo solicitar una cotización.
- ¿Quién recibe el informe y cómo se gestiona el acceso a resultados? Validar el proceso con Operaciones y el responsable de datos.
- ¿Cuándo elegir una prueba de integridad y cuándo combinarla con otras verificaciones? Explicar con escenarios hipotéticos de RR. HH. sin datos de candidatos.

Los contenidos, el acordeón y la interfaz permanecen como en la base. Los resultados ricos de FAQ tienen elegibilidad restringida en Google. Priorizar respuestas visibles y fundamentadas antes de agregar ese marcado. La fase incorpora señales web estándar y conserva la política de entrenamiento. [Elegibilidad de FAQ en Google](https://developers.google.com/search/docs/appearance/structured-data/faqpage)

Tras publicación autorizada, medir rastreo legítimo con los métodos de verificación de cada proveedor. Para búsqueda generativa, registrar mensualmente respuestas y URL citada para el mismo conjunto de consultas, con fecha, país e indicación de sesión privada. Usar referencias del tráfico cuando existan y conservar «origen indeterminado» como categoría. La citación y atribución completa dependen del buscador y de los referrers que entregue.
