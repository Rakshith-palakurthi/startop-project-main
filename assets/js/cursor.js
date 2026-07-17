const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

if (cursorDot && cursorOutline) {
  window.addEventListener('mousemove', (event) => {
    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;
    cursorOutline.style.left = `${event.clientX}px`;
    cursorOutline.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll('a, button, .btn, .glass-card').forEach((element) => {
    element.addEventListener('mouseenter', () => {
      cursorOutline.style.width = '54px';
      cursorOutline.style.height = '54px';
      cursorOutline.style.borderColor = 'rgba(6, 182, 212, 0.5)';
    });

    element.addEventListener('mouseleave', () => {
      cursorOutline.style.width = '36px';
      cursorOutline.style.height = '36px';
      cursorOutline.style.borderColor = 'rgba(255,255,255,0.35)';
    });
  });
}
