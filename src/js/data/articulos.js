/**
 * Artículos que se recomiendan en el bloque «Sigue leyendo» del final de cada
 * artículo (relatedArticles.js, inyectado en el build por inyectar-componentes.js).
 * Sin él, los artículos solo los enlazaba blog.html y Google los tenía casi huérfanos.
 *
 * - tema: los del mismo tema se recomiendan primero.
 * - fecha: la de publicación; dentro de cada grupo van del más nuevo al más antiguo.
 *
 * Al publicar un artículo, se añade aquí.
 */
export const articulos = [
  {
    url: 'articulo-posicionamiento-web-seo-getafe.html',
    tema: 'SEO local',
    fecha: '2026-11-26',
    titulo: 'Posicionamiento web en Getafe: qué debe hacer quien te posicione',
    resumen: 'Antes de contratar, saber si tus clientes te buscan en el mapa o en la web. Datos reales y señales de alarma.',
  },
  {
    url: 'articulo-caso-real-seo-local-google-maps.html',
    tema: 'SEO local',
    fecha: '2026-11-26',
    titulo: 'Caso real de SEO local: cómo rescatar y optimizar una ficha de Google Maps',
    resumen: 'Fusión sin perder reseñas, categorías, 54 productos y reseñas: el paso a paso de una cafetería en Carabanchel.',
  },
  {
    url: 'articulo-ia-agentica-2026.html',
    tema: 'IA y automatización',
    fecha: '2025-12-20',
    titulo: 'IA agéntica y Google: el salto a la toma de decisiones en 2026',
    resumen: 'De la automatización simple a sistemas que deciden y ejecutan: qué cambia para un negocio.',
  },
  {
    url: 'articulo-automatizacion-marketing.html',
    tema: 'IA y automatización',
    fecha: '2025-11-22',
    titulo: 'Desbloquea el potencial de tu negocio con la automatización de marketing',
    resumen: 'Cómo la automatización de marketing ahorra tiempo y mejora la atención a tus clientes.',
  },
  {
    url: 'articulo-redes-sociales-publicidad-local.html',
    tema: 'SEO local',
    fecha: '2025-10-14',
    titulo: 'Más allá del escaparate: redes sociales y publicidad local para atraer clientes de tu zona',
    resumen: 'Cómo conectar con los vecinos de tu zona y atraer clientes nuevos con redes sociales y anuncios por zona.',
  },
  {
    url: 'articulo-seo-post-fiestas.html',
    tema: 'SEO local',
    fecha: '2025-09-10',
    titulo: 'Las fiestas han terminado, ¿y ahora qué? 3 estrategias de SEO local',
    resumen: 'Tres cosas que revisar en tu ficha de Google para reactivar el negocio después de las fiestas del pueblo.',
  },
];
