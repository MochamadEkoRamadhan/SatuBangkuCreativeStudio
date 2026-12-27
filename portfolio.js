const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
document.getElementById('y').textContent = new Date().getFullYear();
const filters = [...document.querySelectorAll('.portfolio-filter')];
const projects = [...document.querySelectorAll('.portfolio-project')];
const emptyState = document.getElementById('portfolio-empty');
const desktopNotice = document.getElementById('desktop-notice');

filters.forEach(filter => {
  const label = filter.textContent.trim();
  const count = filter.dataset.filter === 'all'
    ? projects.length
    : projects.filter(project => project.dataset.category === filter.dataset.filter).length;
  const badge = document.createElement('span');
  badge.className = 'filter-count';
  badge.setAttribute('aria-hidden', 'true');
  badge.textContent = count;
  filter.append(badge);
  filter.dataset.label = label;
  filter.setAttribute('aria-label', `${label}, ${count} proyek`);
});

filters.forEach(filter => filter.addEventListener('click', () => {
  const category = filter.dataset.filter;
  let visible = 0;
  projects.forEach(project => {
    const matches = category === 'all' || project.dataset.category === category;
    project.hidden = !matches;
    project.classList.remove('is-entering');
    if (matches) {
      project.style.setProperty('--card-order', visible);
      requestAnimationFrame(() => project.classList.add('is-entering'));
      visible++;
    }
  });
  filters.forEach(button => button.setAttribute('aria-pressed', button === filter));
  emptyState.hidden = visible > 0;
  if (!visible) emptyState.textContent = `Belum ada karya ${filter.dataset.label} di galeri. Kirimkan dokumentasi proyek untuk ditambahkan.`;
}));

projects.forEach(project => project.addEventListener('animationend', e => {
  if (e.animationName === 'portfolio-card-in') project.classList.remove('is-entering');
}));

desktopNotice.querySelector('.desktop-notice-close').addEventListener('click', () => {
  desktopNotice.hidden = true;
});

const setMenu = open => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
};

menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
addEventListener('pointerdown', e => {
  if (!nav.contains(e.target)) setMenu(false);
});
