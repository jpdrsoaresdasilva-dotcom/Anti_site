let lastX = null;
let lastY = null;

const TRAIL_HOLD_MS = 300;
const TRAIL_FADE_MS = 14700; // Total de 15000ms (15s)

document.addEventListener('mousemove', function(e) {
  const currentX = e.clientX;
  const currentY = e.clientY;

  if (lastX === null || lastY === null) {
    lastX = currentX;
    lastY = currentY;
    return;
  }

  const distance = Math.hypot(currentX - lastX, currentY - lastY);
  const steps = Math.max(Math.floor(distance / 3), 1);

  for (let i = 0; i <= steps; i++) {
    const x = lastX + (currentX - lastX) * (i / steps);
    const y = lastY + (currentY - lastY) * (i / steps);

    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';
    trail.style.opacity = '1';
    trail.style.transition = `opacity ${TRAIL_FADE_MS}ms linear`;

    document.body.appendChild(trail);

    setTimeout(() => {
      trail.style.opacity = '0';
      setTimeout(() => {
        trail.remove();
      }, TRAIL_FADE_MS);
    }, TRAIL_HOLD_MS);
  }

  lastX = currentX;
  lastY = currentY;
}, { passive: true });