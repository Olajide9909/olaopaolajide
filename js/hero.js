// Hero v3: the 3D stage leans toward the pointer (desktop) or sways gently (touch).
(() => {
  const tilt = document.getElementById('h3tilt'); if (!tilt) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const set = (rx, ry) => { tilt.style.setProperty('--rx', rx + 'deg'); tilt.style.setProperty('--ry', ry + 'deg'); };
  if (matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', e => set((e.clientY / innerHeight - .5) * -10, (e.clientX / innerWidth - .5) * 16), { passive: true });
  } else {
    let t = 0; const step = () => { t += .012; set(Math.sin(t * .8) * 3, Math.sin(t) * 8); if (scrollY < innerHeight) requestAnimationFrame(step); else setTimeout(() => requestAnimationFrame(step), 500); };
    requestAnimationFrame(step);
  }
})();
