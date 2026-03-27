/* ================================================================
   HAIR & COMPOUNDS — MOBILE MENU
   Hamburger toggle for full-screen overlay menu.
   Manages aria attributes and body scroll lock.
   ================================================================ */

const btn = document.querySelector('.hc-hamburger');
const overlay = document.querySelector('.hc-mobile-menu');

if (btn && overlay) {
  btn.addEventListener('click', () => {
    const isOpen = overlay.classList.toggle('is-open');
    btn.classList.toggle('is-open', isOpen);
    btn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    btn.setAttribute('aria-expanded', String(isOpen));
    overlay.setAttribute('aria-hidden', String(!isOpen));
    // Prevent body scroll while overlay is open (iOS Safari fix)
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}
