document.addEventListener('DOMContentLoaded', () => {
  const filterList = document.getElementById('filter-list');
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const emptyMessage = document.getElementById('projects-empty');

  if (!filterList || cards.length === 0) return;

  const buttons = Array.from(filterList.querySelectorAll('.filter-btn'));

  filterList.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;

    const selectedFilter = button.dataset.filter || 'all';

    buttons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('filter-btn--active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    let visibleCount = 0;

    cards.forEach((card) => {
      const categories = (card.dataset.categories || '').split(/\s+/);
      const matches =
        selectedFilter === 'all' || categories.includes(selectedFilter);

      card.hidden = !matches;
      card.classList.toggle('project-card--hidden', !matches);

      if (matches) visibleCount += 1;
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount > 0;
    }
  });
});
