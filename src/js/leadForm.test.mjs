import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import { BUDGET_LEAVE_EVENT } from './budgetRules.js';

// El marcado real de la calculadora: si cambia un data-, la prueba se entera.
const html = readFileSync(new URL('../../presupuesto.html', import.meta.url), 'utf8');

/** Página nueva por prueba. Host de producción para que leadApi use fetch, que se sustituye. */
function setup() {
  const dom = new JSDOM(html, { url: 'https://nelsonlondono.es/presupuesto.html' });
  const { window } = dom;
  Object.assign(globalThis, { window, document: window.document, FormData: window.FormData, Option: window.Option });

  const pending = [];
  globalThis.fetch = () =>
    new Promise((resolve) => {
      pending.push(() => resolve(new Response(JSON.stringify({ ok: true }), { status: 201 })));
    });

  const $ = (selector) => window.document.querySelector(selector);
  const form = $('#contact-form');
  return {
    form,
    success: $('[data-form-success]'),
    submitButton: form.querySelector('button[type="submit"]'),
    sent: () => pending.length,
    /** Responde 201 al envío más antiguo y deja correr lo que espera a esa respuesta. */
    async answer() {
      pending.shift()();
      await new Promise((resolve) => setTimeout(resolve, 0));
    },
    fillAndSubmit() {
      form.querySelector('[name="name"]').value = 'Ana';
      form.querySelector('[name="phone"]').value = '600 111 222';
      form.querySelector('[name="privacy_accepted"]').checked = true;
      form.dispatchEvent(new window.Event('submit', { cancelable: true }));
    },
    leaveResult() {
      window.document.dispatchEvent(new window.CustomEvent(BUDGET_LEAVE_EVENT));
    },
  };
}

const { initLeadForm } = await import('./leadForm.js');

test('tras enviar, salir del resultado devuelve el formulario y se puede enviar otro', async () => {
  const page = setup();
  initLeadForm();

  page.fillAndSubmit();
  await page.answer();
  assert.equal(page.form.hidden, true);
  assert.equal(page.success.hidden, false);

  page.leaveResult();
  assert.equal(page.form.hidden, false);
  assert.equal(page.success.hidden, true);
  assert.equal(page.submitButton.disabled, false);

  page.fillAndSubmit();
  assert.equal(page.sent(), 1, 'el segundo presupuesto sale como petición nueva');
  // Sin respuesta, el temporizador de leadApi retendría el proceso hasta que venza.
  await page.answer();
});

test('una respuesta que llega después de salir del resultado no tapa el formulario', async () => {
  const page = setup();
  initLeadForm();

  page.fillAndSubmit();
  page.leaveResult();
  await page.answer();

  assert.equal(page.form.hidden, false);
  assert.equal(page.success.hidden, true);
  assert.equal(page.submitButton.disabled, false);
});
