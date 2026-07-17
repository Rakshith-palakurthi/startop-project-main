document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.glass-card, .feature-card, .service-card, .timeline-item');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(18px)';
    card.style.transition = 'opacity 0.7s ease, transform 0.7s ease';

    window.setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100 * index + 120);
  });
});
