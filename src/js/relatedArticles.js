/**
 * Bloque «Sigue leyendo» del final de cada artículo, sin DOM.
 *
 * Lo escribe inyectar-componentes.js en el build entre <!-- relacionados:start -->
 * y <!-- relacionados:end -->, así los enlaces están en el HTML. Datos en
 * src/js/data/articulos.js.
 */
import { articulos } from './data/articulos.js';

const MAX = 3;

const newestFirst = (a, b) => b.fecha.localeCompare(a.fecha);

/** Primero los del mismo tema, luego el resto; los dos grupos, del más nuevo al más antiguo. */
export function pickRelated(page, list = articulos, max = MAX) {
  const self = list.find((a) => a.url === page);
  const others = list.filter((a) => a.url !== page);
  const sameTopic = others.filter((a) => self && a.tema === self.tema).sort(newestFirst);
  const rest = others.filter((a) => !sameTopic.includes(a)).sort(newestFirst);
  return [...sameTopic, ...rest].slice(0, max);
}

function card(a) {
  return `
<li>
  <a href="/${a.url}" class="group block h-full p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
    <span class="text-sm font-semibold text-primary-blue dark:text-primary-green">${a.tema}</span>
    <h3 class="mt-2 text-lg font-semibold leading-snug text-gray-900 dark:text-gray-100 group-hover:text-primary-blue dark:group-hover:text-primary-green transition-colors">${a.titulo}</h3>
    <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">${a.resumen}</p>
  </a>
</li>`;
}

export function renderRelatedHtml(page) {
  return `
<section aria-labelledby="sigue-leyendo" class="py-16">
  <div class="max-w-5xl mx-auto px-4">
    <h2 id="sigue-leyendo" class="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Sigue leyendo</h2>
    <ul class="grid gap-6 md:grid-cols-3">${pickRelated(page).map(card).join('')}
    </ul>
  </div>
</section>`;
}
