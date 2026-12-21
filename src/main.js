const chapters = [...document.querySelectorAll('.chapter')];
const cube = document.querySelector('#world-cube');
const previousButton = document.querySelector('#previous');
const nextButton = document.querySelector('#next');
const progressButtons = [...document.querySelectorAll('.progress-step')];
const count = document.querySelector('#chapter-count');
const srStatus = document.querySelector('#screen-reader-status');
const note = document.querySelector('#field-note');
const noteTitle = document.querySelector('#note-title');
const noteCopy = document.querySelector('#note-copy');
const noteNumber = document.querySelector('#note-number');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const worlds = [
  {
    title: 'Cyberpunk 2077',
    chapter: '01',
    face: 'Cyberpunk 2077',
    note: 'An inspiration reference: a layered city of neon, rain and restless possibility. Original environment artwork in this index is genre-inspired, not official game art.',
  },
  {
    title: 'Red Dead Redemption 2',
    chapter: '02',
    face: 'Red Dead Redemption 2',
    note: 'An inspiration reference: the long light of the frontier, a dusty trail and the feeling of a horizon just out of reach. Original environment artwork in this index is genre-inspired, not official game art.',
  },
  {
    title: 'The Last of Us',
    chapter: '03',
    face: 'The Last of Us',
    note: 'An inspiration reference: a familiar city made quiet by time and reclaimed by nature. Original environment artwork in this index is genre-inspired, not official game art.',
  },
];

let activeIndex = 0;
let pointerStartX = null;
let pointerStartY = null;
let userNavigated = false;

function setActive(index, { announce = false } = {}) {
  const nextIndex = Math.max(0, Math.min(worlds.length - 1, index));
  activeIndex = nextIndex;
  const world = worlds[nextIndex];

  cube.style.setProperty('--cube-y', `${-90 * nextIndex}deg`);
  cube.setAttribute('aria-label', `3D portfolio cube, currently facing ${world.face}`);
  count.innerHTML = `${world.chapter} <b>/</b> 03`;
  previousButton.disabled = nextIndex === 0;
  nextButton.disabled = nextIndex === worlds.length - 1;

  chapters.forEach((chapter, chapterIndex) => {
    const isActive = chapterIndex === nextIndex;
    chapter.classList.toggle('is-active', isActive);
    if (isActive) chapter.setAttribute('aria-current', 'location');
    else chapter.removeAttribute('aria-current');
  });

  progressButtons.forEach((button, buttonIndex) => {
    const isActive = buttonIndex === nextIndex;
    button.classList.toggle('is-active', isActive);
    if (isActive) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });

  if (announce) srStatus.textContent = `${world.title}, chapter ${nextIndex + 1} of ${worlds.length}.`;
}

function goTo(index, { scroll = true, announce = true } = {}) {
  const boundedIndex = Math.max(0, Math.min(worlds.length - 1, index));
  userNavigated = true;
  setActive(boundedIndex, { announce });
  if (scroll) {
    chapters[boundedIndex].scrollIntoView({
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}

previousButton.addEventListener('click', () => goTo(activeIndex - 1));
nextButton.addEventListener('click', () => goTo(activeIndex + 1));
progressButtons.forEach((button) => {
  button.addEventListener('click', () => goTo(Number(button.dataset.go)));
});

const observer = new IntersectionObserver((entries) => {
  const candidates = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
  if (candidates.length) {
    const nextIndex = Number(candidates[0].target.dataset.index);
    if (nextIndex !== activeIndex) setActive(nextIndex, { announce: userNavigated });
  }
}, { threshold: [0.25, 0.48, 0.68], rootMargin: '-8% 0px -8% 0px' });
chapters.forEach((chapter) => observer.observe(chapter));

window.addEventListener('keydown', (event) => {
  if (note.open || event.altKey || event.ctrlKey || event.metaKey) return;
  const target = event.target;
  if (target instanceof HTMLElement && target.closest('button, a, input, textarea, select, [contenteditable="true"]')) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    event.preventDefault();
    goTo(activeIndex + 1);
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    event.preventDefault();
    goTo(activeIndex - 1);
  }
});

const cubeFrame = document.querySelector('.cube-frame');
cubeFrame.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  pointerStartX = event.clientX;
  pointerStartY = event.clientY;
});
cubeFrame.addEventListener('pointerup', (event) => {
  if (pointerStartX === null) return;
  const dx = event.clientX - pointerStartX;
  const dy = event.clientY - pointerStartY;
  pointerStartX = null;
  pointerStartY = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) goTo(activeIndex + (dx < 0 ? 1 : -1));
});
cubeFrame.addEventListener('pointercancel', () => { pointerStartX = null; pointerStartY = null; });

// A deliberate wheel gesture directly over the object turns one face; elsewhere,
// natural document scrolling selects chapters without trapping the page.
cubeFrame.addEventListener('wheel', (event) => {
  if (Math.abs(event.deltaY) < 32 && Math.abs(event.deltaX) < 32) return;
  event.preventDefault();
  if (cubeFrame.dataset.turning === 'true') return;
  cubeFrame.dataset.turning = 'true';
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  goTo(activeIndex + Math.sign(delta));
  window.setTimeout(() => { cubeFrame.dataset.turning = 'false'; }, reducedMotion.matches ? 100 : 780);
}, { passive: false });

[...document.querySelectorAll('[data-note]')].forEach((button) => {
  button.addEventListener('click', () => {
    const index = Number(button.dataset.note);
    const world = worlds[index];
    noteTitle.textContent = world.title;
    noteCopy.textContent = world.note;
    noteNumber.textContent = `${world.chapter} / 03`;
    note.showModal();
    note.querySelector('.dialog-close').focus();
  });
});
note.addEventListener('click', (event) => {
  if (event.target === note) note.close();
});

setActive(0);
