/* ================================================================
   HAIR & COMPOUNDS — MAIN ENTRY POINT
   Vite bundles these imports into the page.
   Fonts are imported via Fontsource variable packages (D-04, D-05).
   ================================================================ */

// Font imports — Fontsource variable packages provide @font-face with font-display: swap (D-06)
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/dm-sans/wght.css';

// CSS imports — order matters: tokens first, then reset, then typography, then components
import '../css/tokens.css';
import '../css/base.css';
import '../css/typography.css';
import '../css/header.css';
import '../css/footer.css';
import '../css/product-card.css';

// JS modules
import './header-scroll.js';
import './mobile-menu.js';
