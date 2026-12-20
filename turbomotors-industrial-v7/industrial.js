(() => {
  const canvas = document.querySelector('#wheel');
  const button = document.querySelector('#wheel-toggle');
  if (!canvas || !button) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const mask = document.createElement('canvas');
  mask.width = canvas.width;
  mask.height = canvas.height;
  const m = mask.getContext('2d');
  const scale = 4;
  function coordinates(c) {
    c.setTransform(scale, 0, 0, scale, -360 * scale, -213 * scale);
  }
  const opening = new Path2D();
  opening.moveTo(381, 217);
  opening.bezierCurveTo(398, 221, 411, 240, 413, 262);
  opening.bezierCurveTo(415, 287, 397, 312, 370, 317);
  opening.bezierCurveTo(372, 303, 367, 285, 367, 270);
  opening.bezierCurveTo(368, 251, 373, 229, 381, 217);
  opening.closePath();
  coordinates(m);
  m.filter = 'blur(2px)';
  m.fillStyle = '#fff';
  m.fill(opening);
  m.filter = 'none';
  // Keep the photographed rim and central fastener in place.
  m.globalCompositeOperation = 'destination-in';
  m.save();
  m.translate(381.5, 265);
  m.scale(30.5, 49.5);
  const fade = m.createRadialGradient(0, 0, .88, 0, 0, 1);
  fade.addColorStop(0, '#fff');
  fade.addColorStop(1, 'rgba(255,255,255,0)');
  m.fillStyle = fade;
  m.fillRect(-2, -2, 4, 4);
  m.restore();
  m.globalCompositeOperation = 'destination-out';
  m.beginPath();
  m.ellipse(381.5, 265, 9.5, 15, -.13, 0, Math.PI * 2);
  m.fill();
  m.globalCompositeOperation = 'source-over';

  const texture = new Image();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches, angle = 0, previous = 0, frame = 0, visible = true, loaded = false;
  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    coordinates(ctx);
    ctx.save();
    ctx.translate(381.5, 265);
    ctx.scale(30.5, 49.5);
    ctx.rotate(angle);
    ctx.drawImage(texture, -1, -1, 2, 2);
    ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
  }
  function tick(time) {
    frame = 0;
    if (!playing || !visible || document.hidden || !loaded) { previous = 0; return; }
    if (previous) angle = (angle + Math.min((time - previous) / 1000, .05) * 2.7) % (Math.PI * 2);
    previous = time;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function start() {
    if (!frame && playing && visible && !document.hidden && loaded) frame = requestAnimationFrame(tick);
  }
  function updateButton() {
    button.setAttribute('aria-pressed', String(playing));
    button.querySelector('.wheel-icon').textContent = playing ? 'Ⅱ' : '▶';
    button.querySelector('.wheel-label').textContent = playing ? 'Пауза' : 'Вращать';
  }
  button.addEventListener('click', () => {
    playing = !playing;
    if (!playing) stop();
    updateButton();
    start();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (!visible) stop();
      start();
    }).observe(canvas);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    start();
  });
  if (reduced.addEventListener) reduced.addEventListener('change', () => {
    if (reduced.matches) {
      playing = false;
      stop();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      updateButton();
    }
  });
  texture.onload = () => { loaded = true; start(); };
  texture.onerror = () => { button.hidden = true; };
  texture.src = 'assets/rotor-texture.png';
  updateButton();
})();
