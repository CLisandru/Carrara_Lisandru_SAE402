// Exemple : léger effet sur le logo au scroll
document.addEventListener('scroll', () => {
  const logo = document.querySelector('.logo');
  if (!logo) return;
  const y = window.scrollY;
  logo.style.letterSpacing = y > 40 ? '0.22em' : '0.18em';
});
