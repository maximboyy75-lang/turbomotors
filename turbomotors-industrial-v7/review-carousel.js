(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function makeCarousel(viewport, track, group, button, speed, label) {
    if (!viewport || !track || !group || !button) return;
    const originals = [...group.children];
    if (!originals.length) return;
    let paused = false;
    let lastWidth = 0;
    function clearCopies() {
      [...track.children].filter(el => el !== group).forEach(el => el.remove());
      [...group.children].filter(el => !originals.includes(el)).forEach(el => el.remove());
    }
    function updateButton() {
      button.textContent = paused ? '▶ Продолжить' : 'Ⅱ Пауза';
      button.setAttribute('aria-label', (paused ? 'Продолжить прокрутку ' : 'Остановить прокрутку ') + label);
    }
    function setup() {
      track.classList.remove('is-running', 'is-paused');
      clearCopies();
      button.hidden = motion.matches;
      if (motion.matches) return;
      // Fill the viewport before duplicating the complete sequence.
      const width = viewport.getBoundingClientRect().width;
      if (!width) return;
      let attempts = 0;
      while (group.getBoundingClientRect().width < width + 1 && attempts++ < 12) {
        originals.forEach(el => {
          const copy = el.cloneNode(true);
          copy.setAttribute('aria-hidden', 'true');
          copy.inert = true;
          group.appendChild(copy);
        });
      }
      const copy = group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      track.appendChild(copy);
      const distance = group.getBoundingClientRect().width;
      track.style.setProperty('--scroll-duration', Math.max(12, distance / speed) + 's');
      track.classList.toggle('is-paused', paused);
      track.classList.add('is-running');
      updateButton();
    }
    button.addEventListener('click', () => {
      paused = !paused;
      track.classList.toggle('is-paused', paused);
      updateButton();
    });
    const resize = () => {
      const width = viewport.getBoundingClientRect().width;
      if (width !== lastWidth) { lastWidth = width; setup(); }
    };
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(viewport);
    else window.addEventListener('resize', resize);
    if (motion.addEventListener) motion.addEventListener('change', setup);
    else if (motion.addListener) motion.addListener(setup);
    resize();
  }
  makeCarousel(document.querySelector('.partners-viewport'), document.querySelector('.partners-track'),
    document.querySelector('.partners-group'), document.querySelector('#partners-pause'), 30, 'партнёров');
})();
