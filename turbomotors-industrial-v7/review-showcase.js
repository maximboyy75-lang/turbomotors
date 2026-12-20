(() => {
  const showcase = document.querySelector('#review-showcase');
  if (!showcase) return;
  const slides = [...showcase.querySelectorAll('.photo-review')];
  const previous = document.querySelector('#review-prev');
  const next = document.querySelector('#review-next');
  const pause = document.querySelector('#review-pause');
  const position = document.querySelector('#review-position');
  const progress = document.querySelector('#review-progress');
  const announcement = document.querySelector('#review-announcement');
  if (!slides.length || !previous || !next || !pause) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 11000;
  let index = 0, elapsed = 0, last = 0, frame = 0;
  let playing = !motion.matches, visible = !('IntersectionObserver' in window);
  const number = n => String(n).padStart(2, '0');
  function update() {
    position.textContent = number(index + 1) + ' / ' + number(slides.length);
    progress.style.transform = 'scaleX(' + Math.min(1, elapsed / duration) + ')';
    pause.textContent = playing ? 'Ⅱ' : '▶';
    pause.setAttribute('aria-label', playing ? 'Остановить автопрокрутку' : 'Запустить автопрокрутку');
    pause.hidden = motion.matches || slides.length < 2;
  }
  function show(n, manual) {
    index = (n + slides.length) % slides.length;
    elapsed = 0;
    last = 0;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    if (manual) announcement.textContent = 'Отзыв ' + (index + 1) + ' из ' + slides.length;
    update();
  }
  function stopFrame() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }
  function tick(time) {
    frame = 0;
    if (!playing || !visible || document.hidden) { last = 0; return; }
    if (last) elapsed += Math.min(time - last, 100);
    last = time;
    if (elapsed >= duration) show(index + 1, false);
    progress.style.transform = 'scaleX(' + Math.min(1, elapsed / duration) + ')';
    frame = requestAnimationFrame(tick);
  }
  function start() {
    if (!frame && playing && visible && !document.hidden && slides.length > 1)
      frame = requestAnimationFrame(tick);
  }
  previous.addEventListener('click', () => { show(index - 1, true); });
  next.addEventListener('click', () => { show(index + 1, true); });
  pause.addEventListener('click', () => {
    playing = !playing;
    if (playing) start(); else stopFrame();
    update();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopFrame(); else start(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stopFrame();
    }, {threshold:.1}).observe(showcase);
  }
  if (motion.addEventListener) motion.addEventListener('change', () => {
    playing = !motion.matches;
    stopFrame(); update(); start();
  });
  show(0, false);
  start();
})();
