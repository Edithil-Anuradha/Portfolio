/* ===== Colours and basics ===== */
/* Black and white theme with one grey, stored in variables */
:root {
  --black: #0a0a0a;
  --white: #ffffff;
  --grey: #8a8a8a;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }   /* smooth scrolling for menu links */

body {
  margin: 0;
  font-family: system-ui, "Segoe UI", Roboto, sans-serif;
  color: var(--white);
  background: var(--black);
  line-height: 1.6;
}

h1, h2, h3 { line-height: 1.15; margin-top: 0; }

a { color: inherit; }

/* Visible outline for keyboard users (Tab key) */
a:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.container {
  max-width: 64rem;
  margin: 0 auto;
}

.center { text-align: center; }

/* ===== Header and navigation (Flexbox) ===== */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 64rem;
  margin: 0 auto;
  padding: 0.6rem 1rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-links a {
  text-decoration: none;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #cfcfcf;
  transition: color 0.3s;
}

.nav-links a:hover { color: var(--white); }

/* ===== Scene 1: the opening title (hero) ===== */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 6rem 1rem;
  overflow: hidden;
  /* soft spotlight in the middle of a black screen */
  background: radial-gradient(ellipse at center, #2a2a2a 0%, var(--black) 70%);
}

/* Film grain: a faint noise texture over the hero */
.hero::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
  opacity: 0.08;
  pointer-events: none;
}

/* Cinema letterbox bars that slide away when the page opens */
.letterbox {
  position: absolute;
  left: 0;
  right: 0;
  height: 50vh;
  background: var(--black);
  z-index: 2;
  animation: open-bars 1.6s cubic-bezier(0.7, 0, 0.3, 1) forwards;
}
.letterbox.top { top: 0; }
.letterbox.bottom { bottom: 0; }

@keyframes open-bars {
  to { height: 6vh; }
}

.hero-content {
  position: relative;
  z-index: 3;
  max-width: 46rem;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.35em;
  font-size: 0.8rem;
  color: var(--grey);
  opacity: 0;
  animation: fade-up 1s 1.4s forwards;
}

/* The name rises up from behind a hidden line */
.title {
  font-size: clamp(2.8rem, 10vw, 6.5rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0.5rem 0 1.5rem;
}
.title .line {
  display: block;
  overflow: hidden;
}
.title .line span {
  display: inline-block;
  transform: translateY(110%);
  animation: rise 1.2s 1.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

@keyframes rise {
  to { transform: translateY(0); }
}

.intro {
  font-size: 1.15rem;
  color: #d4d4d4;
  opacity: 0;
  animation: fade-up 1s 2.3s forwards;
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(1.5rem); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Buttons: white outline that fills on hover */
.btn,
.contact-links a {
  display: inline-block;
  margin-top: 1.5rem;
  padding: 0.85rem 2rem;
  border: 1px solid currentColor;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.85rem;
  transition: background 0.3s, color 0.3s;
}

.btn {
  opacity: 0;
  animation: fade-up 1s 2.7s forwards;
}

.btn:hover {
  background: var(--white);
  color: var(--black);
}

/* "Scroll" hint with a moving line at the bottom of the hero */
.scroll-hint {
  position: absolute;
  bottom: 9vh;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  text-decoration: none;
  color: var(--grey);
  padding-bottom: 3rem;
  opacity: 0;
  animation: fade-up 1s 3.2s forwards;
}
.scroll-hint::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 1px;
  height: 2.5rem;
  background: var(--grey);
  animation: drip 2s infinite;
}

@keyframes drip {
  0%   { transform: scaleY(0); transform-origin: top; }
  50%  { transform: scaleY(1); transform-origin: top; }
  51%  { transform: scaleY(1); transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
}

/* ===== Scenes 2-4 ===== */
.scene {
  padding: 7rem 1.25rem;
}

.scene.light { background: var(--white); color: var(--black); }
.scene.dark  { background: var(--black); color: var(--white); }

.scene-no {
  text-transform: uppercase;
  letter-spacing: 0.35em;
  font-size: 0.75rem;
  color: var(--grey);
  margin: 0 0 0.5rem;
}

.scene h2 {
  font-size: clamp(2.2rem, 6vw, 4rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 3rem;
}

/* ===== Skill cards (CSS Grid) ===== */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 1.25rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.card {
  border: 1px solid var(--black);
  padding: 1.75rem;
  transition: background 0.35s, color 0.35s;
}

/* Hover: card turns black, text turns white */
.card:hover {
  background: var(--black);
  color: var(--white);
}

.card h3 { font-size: 1.25rem; margin-bottom: 0.5rem; }
.card p { margin: 0; color: inherit; opacity: 0.8; }

/* ===== Projects: big chapter numbers ===== */
.projects {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 3rem;
}

.project {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.chapter {
  font-size: clamp(3.5rem, 10vw, 6rem);
  font-weight: 800;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px var(--white);   /* outlined numbers */
  flex: 0 0 clamp(4.5rem, 13vw, 8rem);      /* same width for 01 and 02 */
}

.project h3 { font-size: clamp(1.4rem, 3vw, 2rem); margin-bottom: 0.75rem; }
.project p { margin: 0; color: #cfcfcf; max-width: 36rem; }

.tags {
  margin-top: 1rem !important;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  color: var(--grey) !important;
}

/* ===== Contact ===== */
.contact-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 1rem 0 0;
}

.contact-links a:hover {
  background: var(--black);
  color: var(--white);
}

/* ===== Footer: like the end credits ===== */
.site-footer {
  text-align: center;
  padding: 4rem 1rem;
  color: var(--grey);
  font-size: 0.85rem;
  letter-spacing: 0.1em;
}

.the-end {
  font-size: 1.5rem;
  color: var(--white);
  font-style: italic;
  margin-top: 0;
}

/* ===== Scroll reveal ===== */
/* Only hidden when JavaScript is on, so the page still works without it */
.js .reveal {
  opacity: 0;
  transform: translateY(2.5rem);
  transition: opacity 0.9s ease, transform 0.9s ease;
}
.js .reveal.visible {
  opacity: 1;
  transform: none;
}

/* ===== Phones and small screens (below 700px) ===== */
@media (max-width: 700px) {
  .nav { flex-direction: column; gap: 0.25rem; }
  .nav-links { gap: 0.25rem 1rem; flex-wrap: wrap; justify-content: center; }
  /* bigger tap targets */
  .nav-links a { display: inline-block; padding: 0.5rem; }

  .hero { padding-top: 8rem; }
  .intro { font-size: 1rem; }

  .scene { padding: 5rem 1.25rem; }

  .project { flex-direction: column; gap: 0.75rem; }

  .contact-links a { padding: 1rem 2rem; }
}

/* ===== Respect users who turn off animations ===== */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0s !important;
    transition-duration: 0.01ms !important;
  }
  html { scroll-behavior: auto; }
}
