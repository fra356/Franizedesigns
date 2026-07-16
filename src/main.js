const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
filters.forEach((button) => button.addEventListener('click', () => {
  filters.forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  projects.forEach((project) => project.hidden = filter !== 'All' && project.dataset.category !== filter);
}));
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav a')];
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  links.forEach((link) => link.toggleAttribute('aria-current', link.getAttribute('href') === `#${entry.target.id}`));
}), { rootMargin: '-40% 0px -55% 0px' });
sections.forEach((section) => observer.observe(section));
document.querySelector('.inquiry')?.addEventListener('submit', (event) => { event.preventDefault(); alert('Thank you. FranizeDesigns Studio will review your private brief.'); });
