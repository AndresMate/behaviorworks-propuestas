(() => {
  const page = document.querySelector('.prisma');
  if (!page) return;
  const assets = JSON.parse(document.getElementById('milo-assets').textContent);
  const toolData = {
    play: { label: 'Play opens new paths', title: 'What if we start with what they love?', copy: 'A favorite activity can become an invitation to explore. We follow their curiosity to share experiences and discover new ways to participate.', image: 'learning', alt: 'A girl and an adult sharing a hand-clapping game' },
    voice: { label: 'Many ways to express themselves', title: 'Listening is discovering, too.', copy: 'A look, a gesture, or a word can share a preference. We make room for their ways of communicating, with opportunities to choose and participate on their own initiative.', image: 'play', alt: 'A girl sharing an activity with colorful toys' },
    life: { label: 'Real life as a starting point', title: 'Their world is full of possibilities.', copy: 'Choosing an activity, sharing an outing, or taking part in a routine. We consider experiences connected to their life and what matters to their family.', image: 'community', alt: 'Girls sharing an everyday moment' },
    family: { label: 'We do it together', title: 'Their first team needs room, too.', copy: 'We listen to the questions, observations, and priorities of the people who share their everyday life. Talking about what happens at home helps build a meaningful path.', image: 'father', alt: 'A father playing with his daughter in nature' }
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
    { label: 'It all starts with listening', title: 'Your family brings a story of its own.', copy: 'Before thinking about a plan, we want to learn about the moments you enjoy, the questions you have, and what you would like to explore in everyday life.', image: 'father', alt: 'A father sharing an outdoor moment with his daughter' },
    { label: 'Their curiosity offers clues', title: 'Let’s look closely at how they discover.', copy: 'Understanding their interests and preferences helps us imagine learning experiences connected to what feels meaningful to them.', image: 'art', alt: 'A girl exploring paint and art materials' },
    { label: 'A team that learns, too', title: 'The path is built together.', copy: 'We share observations, listen to what happens at home, and revisit experiences together. Each stage can bring new questions and possibilities.', image: 'learning', alt: 'A girl and an adult sharing a playful moment' }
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
    topMotion.querySelector('span').textContent = paused ? 'Resume motion' : 'Pause motion';
  };
  topMotion.addEventListener('click', () => footerMotion.click());
  footerMotion.addEventListener('click', syncMotion);
  syncMotion();
})();
