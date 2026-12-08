(() => {
  const root = document.getElementById('five-milo');
  const variants = [...root.querySelectorAll(':scope > section[data-variant]')];
  const ids = ['brisa', 'orbita', 'casa', 'chispa', 'aura', 'prisma'];
  let active = variants[0];
  let scheduled = false;
  const measure = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const page = active.querySelector('.page');
      parent.postMessage({ type: 'proposal:height', height: Math.ceil(page.getBoundingClientRect().height) + 2 }, '*');
    });
  };
  window.addEventListener('message', event => {
    if (event.source !== parent || !event.data || event.data.type !== 'proposal:select') return;
    const index = ids.indexOf(event.data.design);
    if (index < 0 || !['light', 'dark'].includes(event.data.scheme)) return;
    document.documentElement.style.colorScheme = event.data.scheme;
    active = variants[index];
    active.querySelector('.page').dataset.finish = event.data.finish === 'neon' ? 'neon' : 'normal';
    variants.forEach(section => { section.hidden = section !== active; });
    measure();
  });
  root.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = document.getElementById(anchor.getAttribute('href').slice(1));
    if (!target || !active.contains(target)) return;
    event.preventDefault();
    parent.postMessage({ type: 'proposal:scroll', top: Math.max(0, target.getBoundingClientRect().top + window.scrollY) }, '*');
  });
  const observer = new ResizeObserver(measure);
  variants.forEach(section => observer.observe(section.querySelector('.page')));
  document.fonts.ready.then(measure);
  root.querySelectorAll('img').forEach(image => image.addEventListener('load', measure, { once: true }));
  window.addEventListener('resize', measure);
  parent.postMessage({ type: 'proposal:ready' }, '*');
  measure();
})();
