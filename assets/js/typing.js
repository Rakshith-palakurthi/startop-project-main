const heroTitle = document.querySelector('.hero-copy h1');

if (heroTitle) {
  const words = ['Elevate ideas.', 'Build futures.', 'Shape tomorrow.'];
  let wordIndex = 0;
  let charIndex = 0;

  const typeLoop = () => {
    heroTitle.textContent = words[wordIndex].slice(0, charIndex);
    charIndex += 1;

    if (charIndex > words[wordIndex].length) {
      window.setTimeout(() => {
        charIndex = 0;
        wordIndex = (wordIndex + 1) % words.length;
        typeLoop();
      }, 1100);
      return;
    }

    window.setTimeout(typeLoop, 70);
  };

  window.setTimeout(typeLoop, 400);
}
