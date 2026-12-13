let lastX = 0;
let lastY = 0;

document.addEventListener('mousemove', function(e) {
  const currentX = e.clientX;
  const currentY = e.clientY;

  const distance = Math.hypot(currentX - lastX, currentY - lastY);
  const steps = Math.max(Math.floor(distance / 3), 1);

  for (let i = 0; i <= steps; i++) {
    const x = lastX + (currentX - lastX) * (i / steps);
    const y = lastY + (currentY - lastY) * (i / steps);

    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';

    document.body.appendChild(trail);

    // Mantém visível por 225ms antes de iniciar o fade-out de 6.75s
    setTimeout(() => {
      trail.style.opacity = '0';
      setTimeout(() => {
        trail.remove();
      }, 6975);
    }, 225);
  }

  lastX = currentX;
  lastY = currentY;
});