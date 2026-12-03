import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { articulos } from './data/articulos.js';
import { pickRelated } from './relatedArticles.js';

const a = (url, tema, fecha) => ({ url, tema, fecha });
const list = [
  a('seo-viejo.html', 'SEO local', '2025-01-01'),
  a('ia-nuevo.html', 'IA', '2026-06-01'),
  a('seo-nuevo.html', 'SEO local', '2026-01-01'),
  a('seo-medio.html', 'SEO local', '2025-06-01'),
];

test('primero los del mismo tema, del más nuevo al más antiguo, y nunca el propio', () => {
  const urls = pickRelated('seo-viejo.html', list).map((r) => r.url);
  assert.deepEqual(urls, ['seo-nuevo.html', 'seo-medio.html', 'ia-nuevo.html']);
});

test('si faltan del mismo tema, completa con los más nuevos del resto', () => {
  const urls = pickRelated('ia-nuevo.html', list).map((r) => r.url);
  assert.deepEqual(urls, ['seo-nuevo.html', 'seo-medio.html', 'seo-viejo.html']);
});

test('cada artículo recomendado existe como página', () => {
  for (const { url } of articulos) assert.ok(existsSync(new URL(`../../${url}`, import.meta.url)), url);
});
