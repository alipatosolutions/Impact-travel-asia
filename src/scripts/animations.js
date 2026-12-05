const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealTargets = [
  ...document.querySelectorAll('.benefits'),
  ...document.querySelectorAll('.section-heading'),
  ...document.querySelectorAll('.service-card'),
  ...document.querySelectorAll('.verified-stay > div'),
  ...document.querySelectorAll('.condo-photo-grid figure'),
  ...document.querySelectorAll('.about-image, .about-copy'),
  ...document.querySelectorAll('.destination-grid button'),
  ...document.querySelectorAll('.packages-header'),
  ...document.querySelectorAll('.package-card'),
  ...document.querySelectorAll('.service-addons'),
  ...document.querySelectorAll('.steps > div'),
  ...document.querySelectorAll('.cta'),
];

if (!reducedMotion && 'IntersectionObserver' in window) {
  const staggerParents = [
    '.service-grid',
    '.condo-photo-grid',
    '.destination-grid',
    '.package-grid',
    '.steps',
    '.verified-stay',
  ];

  staggerParents.forEach((selector) => {
    document.querySelectorAll(selector).forEach((parent) => {
      Array.from(parent.children).forEach((child, idx) => {
        child.style.setProperty('--stagger', `${Math.min(idx, 5) * 75}ms`);
      });
    });
  });

  revealTargets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));
}
