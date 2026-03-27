/* ================================================================
   HAIR & COMPOUNDS — HEADER SCROLL BEHAVIOR
   Toggles .hc-site-header--scrolled class based on scroll position.
   Detects active nav link from current pathname.
   ================================================================ */

const header = document.querySelector('.hc-site-header');
const hero = document.querySelector('.hc-main > section:first-child');

function onScroll() {
  const threshold = hero ? hero.offsetHeight : 80;
  header.classList.toggle('hc-site-header--scrolled', window.scrollY > threshold);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // Set correct state on page load (handles mid-page refresh)

// Active nav link detection — D-05
document.querySelectorAll('.hc-nav__link').forEach(link => {
  const href = link.getAttribute('href');
  const path = window.location.pathname;
  if (href === path || path.endsWith(href.replace('/', ''))) {
    link.classList.add('hc-nav__link--active');
    link.setAttribute('aria-current', 'page');
  }
});

// CTA smart navigation — D-15
const cta = document.querySelector('.hc-header__cta-desktop');
if (cta) {
  cta.addEventListener('click', (e) => {
    const isHome = window.location.pathname === '/' || window.location.pathname.endsWith('index.html');
    if (isHome) {
      e.preventDefault();
      const contact = document.querySelector('#contact');
      if (contact) {
        contact.scrollIntoView({ behavior: 'smooth' });
      }
    }
    // else: let default <a href> navigate
  });
}
