// Enhance only the photo chart. Leave the comparison and reference tables visible.
(() => {
  const chart = document.querySelector('.id-cards') ||
    document.querySelector('table.id-chart tbody img')?.closest('table');
  if (!chart) return;
  const items = Array.from(chart.querySelectorAll('.id-card, tbody tr'));
  const fields = items.map(item => item.innerText.toLowerCase());
  const panel = document.createElement('div');
  panel.className = 'chart-search';
  panel.innerHTML = `
    <label for="chart-query">Search this chart</label>
    <input type="search" id="chart-query" placeholder="Name or visible feature">
    <button type="button" class="filter-btn">Reset</button>
    <span role="status" aria-live="polite"></span>`;
  (chart.closest('.table-scroll') || chart).before(panel);
  const input = panel.querySelector('input');
  const status = panel.querySelector('[role="status"]');
  const buttons = document.querySelectorAll('.chart-controls [data-filter]');
  function update(habitat) {
    buttons.forEach(button => {
      const selected = button.dataset.filter === habitat;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    items.forEach((item, i) => {
      const match = (habitat === 'all' || item.dataset.habitat === habitat) &&
        words.every(word => fields[i].includes(word));
      item.style.display = match ? '' : 'none';
      if (match) count++;
    });
    status.textContent = count ? `${count} of ${items.length} shown` :
      'No matches. Try one feature or reset the filters.';
  }
  buttons.forEach(button => button.addEventListener('click', () => update(button.dataset.filter)));
  input.addEventListener('input', () =>
    update(document.querySelector('.chart-controls .active')?.dataset.filter || 'all'));
  panel.querySelector('button').addEventListener('click', () => {
    input.value = '';
    update('all');
    input.focus();
  });
  update('all');
})();
