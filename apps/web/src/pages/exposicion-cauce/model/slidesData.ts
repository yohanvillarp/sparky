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
    title: 'APIs de IA opcionales con validación y decisión humana',
    notes:
      'La IA en Cauce apoya pero nunca sustituye al código convencional ni decide publicaciones. Si la búsqueda y las reglas convencionales resuelven la necesidad, no se llama a ningún modelo. Meta (Muse Spark, multimodal y SAM) apoya consultas y reportes en Participación; OpenAI (Responses API, gpt-5.4-mini) asiste a editores en TYPO3. Todo pasa por servidor, caché, validación y confirmación humana. (Tiempo estimado: 50 s)',
  },
  {
    id: 7,
    section: 'Demostración en vivo',
    title: 'Recorrido funcional en Cauce y backend TYPO3',
    notes:
      'Pasamos a la demostración en vivo (2 a 3 minutos): 1) abrir cauce.nikelyh.com y mostrar el selector de los siete sitios; 2) entrar a Participación (caso público autorizado, sin enviar pruebas innecesarias) y Transparencia; 3) cambiar a la sesión preparada del backend TYPO3 para mostrar Layout, Registros y FAL; 4) explicar criterios de IA y el estado de verificación (despliegue, almacenamiento privado y búsqueda asistida comprobados en Azure; pruebas previas de integración multimodal y editorial pendientes de confirmar en producción). (Tiempo estimado: 2–3 min + 20 s cierre)',
  },
]
