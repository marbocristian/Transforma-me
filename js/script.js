const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    menuButton.textContent = isOpen ? '×' : '☰';
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    menuButton.textContent = '☰';
  }));
}

// Garante reprodução silenciosa mesmo em navegadores que reavaliem o estado do vídeo.
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  heroVideo.muted = true;
  heroVideo.defaultMuted = true;
  heroVideo.volume = 0;
  const playSilently = () => heroVideo.play().catch(() => {});
  playSilently();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && heroVideo.paused) playSilently();
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

// Filtros do portfólio
const filters = document.querySelectorAll('.tm-filter');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => {
    item.classList.toggle('is-active', item === button);
    item.setAttribute('aria-pressed', String(item === button));
  });
  const selected = button.dataset.filter;
  document.querySelectorAll('.tm-card').forEach(card => {
    card.hidden = selected !== 'all' && card.dataset.category !== selected;
  });
}));
