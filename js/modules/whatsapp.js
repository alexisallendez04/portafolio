/* =========================================================
   WhatsApp — links con mensaje precargado y formulario
   ========================================================= */

import { CONFIG } from './config.js';

export function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* Links con data-wa="mensaje" */
export function initWhatsappLinks() {
  document.querySelectorAll('[data-wa]').forEach((el) => {
    el.href = waLink(el.dataset.wa);
    el.target = '_blank';
    el.rel = 'noopener';
  });
}

/* Formulario de revisión gratis → WhatsApp */
export function initRevisionForm() {
  const revForm = document.querySelector('[data-wa-form]');
  if (!revForm) return;

  revForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const web = revForm.web.value.trim();
    if (!web) { revForm.web.focus(); return; }
    const msg = `Hola Alexis, quiero la revisión gratis. Mi web/negocio es: ${web}`;
    window.open(waLink(msg), '_blank', 'noopener');
  });
}
