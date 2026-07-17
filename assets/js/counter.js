const counters = document.querySelectorAll('[data-counter]');

const animateCounter = (element) => {
  const target = Number(element.getAttribute('data-counter'));
  const duration = 1200;
  const startTime = performance.now();

  const step = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    element.textContent = `${value}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = `${target}`;
    }
  };

  requestAnimationFrame(step);
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.7 });

counters.forEach((counter) => observer.observe(counter));
