(() => {
  const widget = document.querySelector('#open-line');
  if (!widget) return;
  const toggle = widget.querySelector('.line-toggle');
  const panel = widget.querySelector('.line-panel');
  const close = widget.querySelector('.line-close');
  const input = widget.querySelector('#line-message');
  const whatsapp = widget.querySelector('#line-whatsapp');
  const email = widget.querySelector('#line-email');
  const setOpen = (open) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) close.focus();
    else toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  document.querySelectorAll('[data-open-line]').forEach(button => button.addEventListener('click', () => {
    widget.hidden = false;
    setOpen(true);
  }));
  close.addEventListener('click', () => setOpen(false));
  widget.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  function updateLinks() {
    const message = input.value.trim() || 'Здравствуйте! Хочу обратиться в ТурбоМоторс.';
    whatsapp.href = 'https://wa.me/79183085599?text=' + encodeURIComponent(message);
    email.href = 'mailto:sochitmturbo@gmail.ru?subject=' + encodeURIComponent('Обращение в ТурбоМоторс') +
      '&body=' + encodeURIComponent(message);
  }
  input.addEventListener('input', updateLinks);
  updateLinks();
  const url = window.TurboOpenLineConfig && window.TurboOpenLineConfig.bitrixLoaderUrl;
  if (url) {
    const script = document.createElement('script');
    script.async = true;
    script.src = url;
    script.onload = () => { widget.hidden = true; };
    script.onerror = () => { widget.hidden = false; };
    document.head.appendChild(script);
  }
})();
