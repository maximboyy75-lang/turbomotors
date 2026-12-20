(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stage = document.querySelector('.visual-plate');
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);
  let scrollFrame = 0;
  function updateProgress() {
    scrollFrame = 0;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0) + ')';
  }
  function scheduleProgress() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', scheduleProgress, {passive:true});
  window.addEventListener('resize', scheduleProgress);
  updateProgress();

  if (stage && window.matchMedia('(pointer: fine)').matches) {
    let frame = 0, x = 0, y = 0;
    function move() {
      frame = 0;
      stage.style.setProperty('--product-x', x + 'px');
      stage.style.setProperty('--product-y', y + 'px');
    }
    stage.addEventListener('pointermove', e => {
      if (reduced.matches) return;
      const box = stage.getBoundingClientRect();
      x = ((e.clientX - box.left) / box.width - .5) * 12;
      y = ((e.clientY - box.top) / box.height - .5) * 9;
      if (!frame) frame = requestAnimationFrame(move);
    });
    stage.addEventListener('pointerleave', () => {
      x = 0; y = 0;
      if (!frame) frame = requestAnimationFrame(move);
    });
  }

  if (!('IntersectionObserver' in window) || reduced.matches) return;
  const items = [...document.querySelectorAll(
    '.section-heading,.service-tile,.photo-equipment,.process-heading,.stage-card,.review-showcase,.cooperation-grid,.repair-heading,.repair-visual,.repair-copy,.fault-cards article,.article-tile'
  )];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.classList.remove('reveal-pending');
      observer.unobserve(entry.target);
    });
  }, {threshold:.08, rootMargin:'0px 0px 35px 0px'});
  items.forEach(item => {
    item.classList.add('reveal-item');
    if (item.getBoundingClientRect().top > window.innerHeight + 40) {
      item.classList.add('reveal-pending');
      observer.observe(item);
    } else item.classList.add('is-visible');
  });
  document.documentElement.classList.add('motion-ready');
  if (reduced.addEventListener) reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    observer.disconnect();
    items.forEach(item => { item.classList.remove('reveal-pending'); item.classList.add('is-visible'); });
  });
})();
