/*===== MOBILE MENU =====*/
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navMenu) navMenu.classList.remove('show');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  });
});

/*===== SCROLL SECTIONS ACTIVE LINK =====*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
  const scrollY = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 90;
    const sectionId = current.getAttribute('id');
    const targetLink = document.querySelector(`.nav__menu a[href*="${sectionId}"]`);

    if (!targetLink) return;
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      targetLink.classList.add('active-link');
    } else {
      targetLink.classList.remove('active-link');
    }
  });
};

window.addEventListener('scroll', scrollActive, { passive: true });

/*===== CUTTING MAT RULERS & LIVE COORDINATES =====*/
const cuttingMat = document.getElementById('cutting-mat');
const matRulers = document.getElementById('mat-rulers');
const matCoords = document.getElementById('mat-coords');

const GRID_STEP_PX = 20;
const GRID_OFFSET_PX = 19;

function renderMatRulers() {
  if (!cuttingMat || !matRulers) return;

  const width = cuttingMat.clientWidth;
  const height = cuttingMat.clientHeight;
  const cols = Math.floor((width - GRID_OFFSET_PX * 2) / GRID_STEP_PX);
  const rows = Math.floor((height - GRID_OFFSET_PX * 2) / GRID_STEP_PX);

  const fragment = document.createDocumentFragment();
  const labelEvery = width < 520 ? 5 : 2;

  for (let i = 1; i <= cols; i += 1) {
    if (i % labelEvery !== 0 && i % 5 !== 0) continue;
    const xPos = GRID_OFFSET_PX + i * GRID_STEP_PX;

    const topTick = document.createElement('span');
    topTick.className = 'mat-ruler-tick mat-ruler-tick--top';
    topTick.style.left = `${xPos}px`;
    topTick.textContent = i;
    fragment.appendChild(topTick);

    const bottomTick = document.createElement('span');
    bottomTick.className = 'mat-ruler-tick mat-ruler-tick--bottom';
    bottomTick.style.left = `${xPos}px`;
    bottomTick.textContent = i;
    fragment.appendChild(bottomTick);
  }

  for (let j = 1; j <= rows; j += 1) {
    if (j % labelEvery !== 0 && j % 5 !== 0) continue;
    const yPos = GRID_OFFSET_PX + j * GRID_STEP_PX;

    const leftTick = document.createElement('span');
    leftTick.className = 'mat-ruler-tick mat-ruler-tick--left';
    leftTick.style.top = `${yPos}px`;
    leftTick.textContent = j;
    fragment.appendChild(leftTick);

    const rightTick = document.createElement('span');
    rightTick.className = 'mat-ruler-tick mat-ruler-tick--right';
    rightTick.style.top = `${yPos}px`;
    rightTick.textContent = j;
    fragment.appendChild(rightTick);
  }

  matRulers.replaceChildren(fragment);
}

renderMatRulers();
window.addEventListener('resize', renderMatRulers);

if (cuttingMat && matCoords) {
  cuttingMat.addEventListener('mousemove', (event) => {
    const rect = cuttingMat.getBoundingClientRect();
    const xCm = Math.max(0, (event.clientX - rect.left - GRID_OFFSET_PX) / GRID_STEP_PX);
    const yCm = Math.max(0, (event.clientY - rect.top - GRID_OFFSET_PX) / GRID_STEP_PX);
    matCoords.textContent = `X: ${xCm.toFixed(1).padStart(4, '0')} cm · Y: ${yCm.toFixed(1).padStart(4, '0')} cm`;
  });

  cuttingMat.addEventListener('mouseleave', () => {
    matCoords.textContent = 'X: 00.0 cm · Y: 00.0 cm';
  });
}

/*===== COURSEWORK TASK FILTERS =====*/
const filterButtons = document.querySelectorAll('.filter-btn');
const taskGroups = document.querySelectorAll('.work__group');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove('is-active'));
    button.classList.add('is-active');

    taskGroups.forEach((group) => {
      const shouldShow = filter === 'all' || group.dataset.group === filter;
      group.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

/*===== SCROLL REVEAL ANIMATION =====*/
if (typeof ScrollReveal !== 'undefined') {
  const sr = ScrollReveal({
    origin: 'bottom',
    distance: '18px',
    duration: 600,
    delay: 60,
    easing: 'ease-out',
  });

  sr.reveal('.cutting-mat', { delay: 40 });
  sr.reveal('.about__media, .about__content', { interval: 100 });
  sr.reveal('.skills__showcase, .skill-tile', { interval: 50 });
  sr.reveal('.work__card', { interval: 45 });
}
