/* =========================================================
   Animaciones — entrada del hero, aparición al hacer scroll,
   contador de cifras y header que se esconde al bajar.
   Los estilos están en css/components/animations.css.
   ========================================================= */

/* Bloques cuyos hijos aparecen uno detrás de otro */
const STAGGER = [
  '.section-head',
  '.rubros',
  '.work-list',
  '.steps',
  '.plans',
  '.about-text',
  '.faq',
  '.site-footer .container'
];

/* Elementos que aparecen solos */
const SINGLE = [
  '#proceso .h2',
  '#proceso .section-intro',
  '#precios .h2',
  '.faq-layout > .h2',
  '.revision',
  '.about-photo',
  '.case-shot'
];

const root = document.documentElement;

/* Divide el título en palabras para que entren de a una */
function splitHeroTitle() {
  const title = document.querySelector('.hero-title');
  if (!title) return;
  const text = title.textContent.trim();
  title.setAttribute('aria-label', text);
  title.innerHTML = text
    .split(/\s+/)
    .map((word, i) => `<span class="word" aria-hidden="true"><span style="--w:${i}">${word}</span></span>`)
    .join(' ');
}

/* Cifras del hero: cuentan desde 0 (solo las que empiezan con un número) */
function countUpStats() {
  document.querySelectorAll('.stats > div').forEach((item, i) => item.style.setProperty('--i', i));

  document.querySelectorAll('.stats dt').forEach((dt) => {
    const match = dt.textContent.trim().match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2];
    const duration = 1400;
    dt.textContent = `0${suffix}`;

    setTimeout(() => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(2, -10 * t); // ease-out expo
        dt.textContent = `${Math.round(target * (t === 1 ? 1 : eased))}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, 900);
  });
}

/* Marca los elementos y los muestra cuando entran en pantalla */
function revealOnScroll() {
  const targets = [];

  STAGGER.forEach((selector) => {
    document.querySelectorAll(selector).forEach((parent) => {
      Array.from(parent.children).forEach((child, i) => {
        child.style.setProperty('--i', Math.min(i, 6));
        targets.push(child);
      });
    });
  });
  SINGLE.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => targets.push(el));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  targets.forEach((el) => {
    el.setAttribute('data-reveal', '');
    observer.observe(el);
  });
}

/* Header: sombra al bajar, se esconde bajando y vuelve subiendo */
function headerOnScroll() {
  const header = document.querySelector('.site-header');
  const menu = document.getElementById('menu');
  if (!header) return;

  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const menuOpen = menu && menu.classList.contains('is-open');
    header.classList.toggle('is-scrolled', y > 8);
    header.classList.toggle('is-hidden', !menuOpen && y > window.innerHeight * 0.6 && y > lastY);
    lastY = y;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });

  // Si alguien navega con teclado, el header siempre se ve
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  update();
}

export function initAnimations() {
  // Sin .motion (sin JS a tiempo o con "reducir movimiento") no se anima nada
  if (!root.classList.contains('motion')) return;

  splitHeroTitle();
  countUpStats();
  revealOnScroll();
  headerOnScroll();
  root.classList.add('motion-ready');
}
