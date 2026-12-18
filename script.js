const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.11 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project-card')];
filters.forEach((button) => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach((item) => item.classList.toggle('active', item === button));
  cards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
}));
