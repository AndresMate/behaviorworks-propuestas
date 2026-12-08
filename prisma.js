(() => {
  const page = document.querySelector('.prisma');
  if (!page) return;
  const assets = JSON.parse(document.getElementById('milo-assets').textContent);
  const toolData = {
    play: { label: 'El juego abre caminos', title: '¿Y si empezamos por lo que le encanta?', copy: 'Una actividad favorita puede convertirse en una invitación a explorar. Partimos de su curiosidad para compartir experiencias y descubrir nuevas formas de participar.', image: 'learning', alt: 'Niña y acompañante compartiendo un juego de manos' },
    voice: { label: 'Muchas maneras de expresarse', title: 'Escuchar también es descubrir.', copy: 'Una mirada, un gesto o una palabra pueden compartir una preferencia. Damos espacio a sus formas de comunicar, con oportunidades para elegir y participar desde su iniciativa.', image: 'play', alt: 'Niña compartiendo una actividad con juguetes de colores' },
    life: { label: 'La vida real, como punto de partida', title: 'Su mundo está lleno de posibilidades.', copy: 'Elegir una actividad, compartir una salida o participar en una rutina. Pensamos en experiencias conectadas con lo que vive y con lo que resulta valioso para su familia.', image: 'community', alt: 'Niñas compartiendo un momento cotidiano' },
    family: { label: 'Lo hacemos en compañía', title: 'Su primer equipo también necesita espacio.', copy: 'Escuchamos las preguntas, observaciones y prioridades de quienes comparten su día a día. Conversar sobre lo que ocurre en casa ayuda a construir un camino con sentido.', image: 'father', alt: 'Padre jugando con su hija en la naturaleza' }
  };
  const panel = document.getElementById('prisma-lab-panel');
  page.querySelectorAll('[data-prisma-tool]').forEach(button => button.addEventListener('click', () => {
    page.querySelectorAll('[data-prisma-tool]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const data = toolData[button.dataset.prismaTool];
    panel.querySelector('[data-prisma-label]').textContent = data.label;
    panel.querySelector('[data-prisma-title]').textContent = data.title;
    panel.querySelector('[data-prisma-copy]').textContent = data.copy;
    panel.querySelector('img').src = assets[data.image];
    panel.querySelector('img').alt = data.alt;
  }));
  const steps = [
    { label: 'Todo empieza por escucharnos', title: 'Tu familia trae una historia propia.', copy: 'Antes de pensar en un plan, queremos conocer los momentos que disfrutan, las preguntas que tienen y lo que les gustaría explorar en su vida cotidiana.', image: 'father', alt: 'Padre compartiendo un momento al aire libre con su hija' },
    { label: 'Su curiosidad nos da pistas', title: 'Miremos de cerca su manera de descubrir.', copy: 'Conocer sus intereses y preferencias ayuda a imaginar experiencias de aprendizaje que se conecten con aquello que le resulta significativo.', image: 'art', alt: 'Niña explorando pintura y materiales de arte' },
    { label: 'Un equipo que también aprende', title: 'El camino se construye en compañía.', copy: 'Compartimos observaciones, escuchamos lo que ocurre en casa y revisamos juntos las experiencias. Cada etapa puede traer nuevas preguntas y posibilidades.', image: 'learning', alt: 'Niña y acompañante compartiendo un momento de juego' }
  ];
  const journey = document.getElementById('prisma-journey-panel');
  const buttons = [...page.querySelectorAll('[data-prisma-step]')];
  let current = 0;
  let manual = false;
  const selectStep = index => {
    current = index;
    const data = steps[index];
    buttons.forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });
    journey.setAttribute('aria-labelledby', buttons[index].id);
    journey.querySelector('[data-prisma-step-label]').textContent = data.label;
    journey.querySelector('[data-prisma-step-title]').textContent = data.title;
    journey.querySelector('[data-prisma-step-copy]').textContent = data.copy;
    journey.querySelector('img').src = assets[data.image];
    journey.querySelector('img').alt = data.alt;
    journey.querySelector('.prisma-progress span').style.width = `${(index + 1) / steps.length * 100}%`;
  };
  buttons.forEach((button, index) => button.addEventListener('click', () => { manual = true; selectStep(index); }));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const inView = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    journey.dataset.inView = 'true';
  }, { threshold: 0.15 });
  inView.observe(journey);
  setInterval(() => {
    if (manual || reduced.matches || page.classList.contains('paused') || page.closest('section').hidden || document.hidden || journey.dataset.inView !== 'true') return;
    selectStep((current + 1) % steps.length);
  }, 6500);
  const topMotion = page.querySelector('.prisma-motion');
  const footerMotion = page.querySelector('.motion-btn');
  const syncMotion = () => {
    const paused = page.classList.contains('paused');
    topMotion.setAttribute('aria-pressed', String(paused));
    topMotion.querySelector('span').textContent = paused ? 'Reanudar movimiento' : 'Pausar movimiento';
  };
  topMotion.addEventListener('click', () => footerMotion.click());
  footerMotion.addEventListener('click', syncMotion);
  syncMotion();
})();
