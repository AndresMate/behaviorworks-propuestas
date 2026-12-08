(() => {
  const designs = [
    { id: 'brisa', name: 'Brisa', description: 'Coral, blue, and organic shapes. Warmth with personality.' },
    { id: 'orbita', name: 'Órbita', description: 'Violet and lime. A playful, rounded, contemporary approach.' },
    { id: 'casa', name: 'Casa', description: 'Forest green and yellow. A warm, natural experience.' },
    { id: 'chispa', name: 'Chispa', description: 'Cobalt, pink, and yellow. A bold graphic concept full of energy.' },
    { id: 'aura', name: 'Aura', description: 'Deep teal and coral. A calm editorial layout.' },
    { id: 'prisma', name: 'Prisma', description: 'A colorful universe with movement and four finishes to explore.' }
  ];
  const finishes = [
    { value: 'auto', label: 'Automatic' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'neon-light', label: 'Light neon' },
    { value: 'neon-dark', label: 'Dark neon' }
  ];
  const frame = document.getElementById('design-preview');
  const picker = document.querySelector('.design-picker');
  const theme = document.getElementById('theme');
  const params = new URLSearchParams(location.search);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  let selected = designs.some(design => design.id === params.get('estilo')) ? params.get('estilo') : 'brisa';
  const preferredThemes = new Map();
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let ready = false;

  function updateThemeOptions(preferred) {
    const available = selected === 'prisma' ? finishes : finishes.slice(0, 3);
    theme.replaceChildren(...available.map(finish => new Option(finish.label, finish.value)));
    theme.value = available.some(finish => finish.value === preferred) ? preferred : preferred === 'neon-light' ? 'light' : preferred === 'neon-dark' ? 'dark' : 'auto';
  }
  updateThemeOptions(params.get('tema') || 'auto');

  function sendSelection() {
    const value = theme.value;
    const scheme = value === 'auto' ? (systemTheme.matches ? 'dark' : 'light') : value.endsWith('dark') ? 'dark' : 'light';
    const finish = value.startsWith('neon-') ? 'neon' : 'normal';
    document.documentElement.style.colorScheme = scheme;
    if (ready) frame.contentWindow.postMessage({ type: 'proposal:select', design: selected, scheme, finish }, '*');
  }

  function updatePresentation(scrollToDesign) {
    const index = designs.findIndex(design => design.id === selected);
    const design = designs[index];
    picker.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.design === selected)));
    document.getElementById('design-description').textContent = design.description;
    document.getElementById('proposal-count').textContent = `${index + 1} of ${designs.length}`;
    frame.title = `${design.name} concept`;
    document.title = `${design.name} · Website design concepts`;
    const url = new URL(location.href);
    url.searchParams.set('estilo', selected);
    url.searchParams.set('tema', theme.value);
    history.replaceState(null, '', url);
    sendSelection();
    if (scrollToDesign) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  picker.addEventListener('click', event => {
    const button = event.target.closest('[data-design]');
    if (!button) return;
    const previousTheme = theme.value;
    preferredThemes.set(selected, previousTheme);
    selected = button.dataset.design;
    updateThemeOptions(preferredThemes.get(selected) || previousTheme);
    updatePresentation(true);
  });
  theme.addEventListener('change', () => { preferredThemes.set(selected, theme.value); updatePresentation(false); });
  systemTheme.addEventListener('change', sendSelection);
  frame.addEventListener('load', () => { ready = true; sendSelection(); window.scrollTo({ top: 0, behavior: 'auto' }); });
  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow || !event.data || typeof event.data !== 'object') return;
    if (event.data.type === 'proposal:ready') { ready = true; sendSelection(); }
    if (event.data.type === 'proposal:height' && Number.isFinite(event.data.height) && event.data.height > 100 && event.data.height < 30000) {
      frame.style.height = `${Math.ceil(event.data.height)}px`;
    }
    if (event.data.type === 'proposal:scroll' && Number.isFinite(event.data.top) && event.data.top >= 0 && event.data.top < 30000) {
      const headerHeight = document.querySelector('.presentation-header').getBoundingClientRect().height;
      window.scrollTo({ top: Math.max(0, frame.getBoundingClientRect().top + window.scrollY + event.data.top - headerHeight - 16), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }
  });
  document.getElementById('back-top').addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
  updatePresentation(false);
  window.scrollTo({ top: 0, behavior: 'auto' });
})();
