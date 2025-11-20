// Scroll animation
const cards = document.querySelectorAll('.card');
window.addEventListener('scroll', () => {
  cards.forEach(c => {
    const pos = c.getBoundingClientRect().top;
    if (pos < window.innerHeight - 50) {
      c.style.opacity = 1;
      c.style.transform = 'translateY(0)';
    }
  });
});
