const particleCanvas = document.createElement('canvas');
particleCanvas.className = 'particle-canvas';
particleCanvas.setAttribute('aria-hidden', 'true');
document.body.appendChild(particleCanvas);

const ctx = particleCanvas.getContext('2d');
let width = 0;
let height = 0;
let particles = [];

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  particleCanvas.width = width;
  particleCanvas.height = height;
  particles = Array.from({ length: Math.min(70, Math.floor(width / 18)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.4,
    dx: (Math.random() - 0.5) * 0.35,
    dy: (Math.random() - 0.5) * 0.35
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  particles.forEach((particle) => {
    particle.x += particle.dx;
    particle.y += particle.dy;
    if (particle.x < 0 || particle.x > width) particle.dx *= -1;
    if (particle.y < 0 || particle.y > height) particle.dy *= -1;
    ctx.beginPath();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawParticles();
