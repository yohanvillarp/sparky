import type { SlideMeta } from '@/entities/exposicion'

export const CAUCE_SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    section: 'Gerencia de TI · Unidad II',
    title: 'Corporaciones y portales gubernamentales: TYPO3 CMS en Cauce',
    notes:
      'Presentamos nuestro proyecto de la Unidad II de Gerencia de TI: la implementación de TYPO3 CMS en Cauce, una organización ficticia de gestión territorial que integra un portal corporativo y seis portales de orientación ciudadana. Al cierre haremos una demostración funcional del entorno real. (Tiempo estimado: 20 s)',
  },
  {
    id: 2,
    section: 'La organización',
    title: 'Cauce: gestión territorial unificada para Madre de Dios',
    notes:
      'Cauce nace como un caso ficticio de desarrollo y gestión territorial enfocado inicialmente en Tambopata y Puerto Maldonado, con proyección a Manu y Tahuamanu. Su propósito es evitar sitios inconexos y reunir información, orientación y participación ciudadana en un solo ecosistema. Aclarar que es una organización académica ficticia y no una entidad estatal oficial. (Tiempo estimado: 45 s)',
  },
  {
    id: 3,
    section: 'Estructura y gobierno',
    title: 'Organigrama funcional y flujo editorial controlado',
    notes:
      'La estructura propuesta —que es un organigrama funcional distinto de nuestro equipo estudiantil— articula una Dirección general y cuatro áreas especializadas. En TYPO3 esto se traduce en permisos diferenciados y Workspaces con flujo Edición → Revisión → Publicación, para preparar cambios sin alterar de inmediato el sitio público. (Tiempo estimado: 45 s)',
  },
  {
    id: 4,
    section: 'Ecosistema multisitio',
    title: 'Siete portales independientes bajo una sola instancia TYPO3',
    notes:
      'En lugar de mantener siete aplicaciones separadas, TYPO3 14.3 gestiona los siete portales desde una sola instalación: el portal corporativo Cauce y los seis portales temáticos (Tambopata, Participación, Transparencia, Servicios, Turismo y Ambiente). Cada uno conserva su dominio e identidad compartiendo componentes y seguridad. Recordar que es un ecosistema ficticio. (Tiempo estimado: 50 s)',
  },
  {
    id: 5,
    section: 'Implementación técnica',
    title: 'Capacidades de TYPO3 14.3 y despliegue en Microsoft Azure',
    notes:
      'En el CMS utilizamos Layout para páginas, Registros para datos estructurados, FAL para medios y Workspaces para control editorial. En producción corre en una VM Ubuntu 24.04 LTS en Azure (Standard B2s) con Docker Compose: Caddy gestiona HTTPS, Cloudflare los DNS de los siete dominios, TYPO3 corre con PHP 8.4/Nginx y MariaDB 11.8 en volúmenes persistentes, actualizando código desde GitHub mediante systemd. (Tiempo estimado: 55 s)',
  },
  {
    id: 6,
    section: 'Inteligencia artificial',
    title: 'Cuatro modelos de IA, dos proveedores',
    notes:
      'En Cauce aplicamos un principio claro: código y búsqueda convencional primero; la IA se invoca solo cuando aporta valor y siempre con supervisión humana. No son cuatro proveedores, sino cuatro modelos de dos proveedores. De Meta integramos SAM 3.1 (sam-3.1) para segmentación opcional de fotografías por concepto en Participación sin medir dimensiones físicas; Muse Spark 1.3 (muse-spark-1.3) para clasificar fotos, extraer datos de PDF, resolver búsquedas ambiguas sobre candidatos ya publicados, orientar trámites y borrador de comunicados; y Muse Voice Transcribe 1.0 (muse-voice-transcribe-1.0) para transcribir notas de voz ciudadanas. De OpenAI integramos GPT-5.4 mini (gpt-5.4-mini) mediante la Responses API como asistencia editorial en TYPO3, configurable con CAUCE_OPENAI_MODEL. Todo corre desde servidor con caché y control humano: ningún modelo publica ni altera permisos. (Tiempo estimado: 50 s)',
  },
  {
    id: 7,
    section: 'Demostración en vivo',
    title: 'Recorrido funcional en Cauce y backend TYPO3',
    notes:
      'Pasamos a la demostración en vivo (2 a 3 minutos): 1) abrir cauce.nikelyh.com y mostrar el selector de los siete sitios; 2) entrar a Participación (caso público autorizado, sin enviar pruebas innecesarias) y Transparencia; 3) cambiar a la sesión preparada del backend TYPO3 para mostrar Layout, Registros y FAL; 4) explicar criterios de IA y el estado de verificación (despliegue, almacenamiento privado y búsqueda asistida comprobados en Azure; pruebas previas de integración multimodal y editorial pendientes de confirmar en producción). (Tiempo estimado: 2–3 min + 20 s cierre)',
  },
]
