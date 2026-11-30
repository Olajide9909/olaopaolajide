// Section tabs (about-me.txt, results.csv ...): left/right arrows on the strip, so it's
// obvious the row scrolls sideways; the chosen tab is kept in view; a one-time nudge hints at more.
(() => {
  const bar = document.querySelector('.win-bar'), strip = bar && bar.querySelector('.win-tabs');
  if (!strip) return;
  const mk = (dir, label) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = `tab-arrow ${dir}`; b.setAttribute('aria-label', label);
    b.innerHTML = dir === 'prev' ? '&#8249;' : '&#8250;';
    b.addEventListener('click', () => strip.scrollBy({ left: (dir === 'prev' ? -1 : 1) * strip.clientWidth * 0.7, behavior: 'smooth' }));
    return b;
  };
  const wrap = document.createElement('div'); wrap.className = 'tabs-wrap';
  strip.parentNode.insertBefore(wrap, strip);
  const prev = mk('prev', 'Previous sections'), next = mk('next', 'More sections');
  wrap.append(prev, strip, next);

  const update = () => {
    const max = strip.scrollWidth - strip.clientWidth;
    const over = max > 4;
    wrap.classList.toggle('scrollable', over);
    prev.classList.toggle('show', over && strip.scrollLeft > 4);
    next.classList.toggle('show', over && strip.scrollLeft < max - 4);
  };
  strip.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();

  // keep the selected tab in view when it changes (menu links, clicks)
  new MutationObserver(() => {
    const on = strip.querySelector('button.on'); if (!on) return;
    const l = on.offsetLeft - strip.offsetLeft, r = l + on.offsetWidth;
    if (l < strip.scrollLeft || r > strip.scrollLeft + strip.clientWidth)
      strip.scrollTo({ left: l - (strip.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' });
  }).observe(strip, { subtree: true, attributes: true, attributeFilter: ['class'] });

  // one gentle nudge the first time the strip is seen, if it can scroll
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; io.disconnect();
      if (strip.scrollWidth - strip.clientWidth < 5 || strip.scrollLeft > 0) return;
      setTimeout(() => { strip.scrollTo({ left: 70, behavior: 'smooth' }); setTimeout(() => strip.scrollTo({ left: 0, behavior: 'smooth' }), 700); }, 400);
    }, { threshold: 1 });
    io.observe(strip);
  }
})();
