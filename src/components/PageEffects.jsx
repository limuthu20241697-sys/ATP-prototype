// The small motion effects, switched on once the page is drawn (the same code as the old shared.js):
// PART 5 (Ravini Nethra) · titles and cards fade in as you scroll to them, and the giant outlined words close up.
// PART 3 (Limuthu Liyanage) · a soft light that follows the mouse, buttons that lean towards the mouse,
// and pausing the endless animations while they are off screen.
// All of it is skipped if the visitor asked for reduced motion. It draws nothing itself.
import { useEffect } from 'react';

export default function PageEffects() {
  useEffect(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Scroll-in effect ---
    if (reducedMotion) {
      document.querySelectorAll('.giant').forEach((el) => el.classList.add('in'));
      return;
    }
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        reveal.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.head > div, .venue-in > *, .why-card, .step, .team-card, .newsletter-in > *').forEach((el) => {
      el.classList.add('reveal');
      el.style.setProperty('--i', [...el.parentNode.children].indexOf(el)); // cards in a row come in one after another
      reveal.observe(el);
    });
    document.querySelectorAll('.giant').forEach((el) => reveal.observe(el));

    // --- Mouse light and magnetic buttons (only with a real mouse) ---
    if (matchMedia('(pointer: fine)').matches) {
      // Sections marked data-cursor-light get a glow that follows the mouse.
      document.querySelectorAll('[data-cursor-light]').forEach((section) => {
        const glow = document.createElement('span');
        glow.className = 'cursor-light';
        glow.setAttribute('aria-hidden', 'true');
        section.append(glow);
        section.addEventListener('pointermove', (e) => {
          const box = section.getBoundingClientRect();
          glow.style.opacity = '1';
          glow.style.transform = `translate(${e.clientX - box.left - 300}px, ${e.clientY - box.top - 300}px)`;
        });
        section.addEventListener('pointerleave', () => { glow.style.opacity = '0'; });
      });

      // Buttons marked data-magnetic move up to 8px towards the mouse.
      document.querySelectorAll('[data-magnetic]').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          const box = btn.getBoundingClientRect();
          const x = (e.clientX - box.left - box.width / 2) / box.width;
          const y = (e.clientY - box.top - box.height / 2) / box.height;
          btn.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
        });
        btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
      });
    }

    // --- The endless animations (portal, rings, stars, marquee) only run while they are on screen ---
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-paused', !entry.isIntersecting));
    });
    document.querySelectorAll('.portal-img, .ring-a, .ring-b, .marquee-track, .stars, .venue-img').forEach((el) => watcher.observe(el));
  }, []);

  return null;
}
