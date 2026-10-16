/* =========================================================
   Alexis Allendez — interacciones
   Todo funciona sin JS; esto solo mejora la experiencia.
   Cada parte vive en js/modules/.
   ========================================================= */

import { CONFIG } from './modules/config.js';
import { initWhatsappLinks, initRevisionForm } from './modules/whatsapp.js';
import { initNavigation } from './modules/navigation.js';
import { initProjects } from './modules/projects.js';
import { initAnimations } from './modules/animations.js';

initWhatsappLinks();
initRevisionForm();
initNavigation();
initProjects();
initAnimations();

/* ---------- Datos que cambian ---------- */
document.querySelectorAll('[data-cupo]').forEach((el) => { el.textContent = CONFIG.proximoCupo; });
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
