(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  const stage = document.querySelector('.santa-motion .dispatch-stage');
  const brief = document.querySelector('.creatyv-brief');
  if (brief && 'IntersectionObserver' in window) {
    brief.setAttribute('data-reception-ready', '');
    const reveal = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      brief.setAttribute('data-in-view', '');
      reveal.disconnect();
    }, {threshold: .12});
    reveal.observe(brief);
  }
  if (!stage || !matchMedia('(min-width: 761px)').matches) return;
  let frame = 0;
  const draw = () => {
    frame = 0;
    if (motion.matches) return;
    const box = stage.getBoundingClientRect();
    if (box.bottom <= 0) return;
    const t = Math.min(1, Math.max(0, -box.top / box.height));
    stage.style.setProperty('--photo-shift', (t * 52).toFixed(1) + 'px');
    stage.style.setProperty('--text-shift', (t * 17).toFixed(1) + 'px');
  };
  addEventListener('scroll', () => {if (!frame) frame = requestAnimationFrame(draw);}, {passive:true});
  draw();
})();
