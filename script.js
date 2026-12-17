const filters = document.querySelectorAll('[data-filter]');
const list = document.querySelector('#places');
const compact = document.querySelector('#compact');
const nameInput = document.querySelector('#name');
const preview = document.querySelector('#preview');

function setActiveFilter(value) {
  for (const button of filters) {
    const active = button.dataset.filter === value;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  applyFilter(value);
}

for (const button of filters) {
  button.addEventListener('click', () => setActiveFilter(button.dataset.filter));
}

function updatePreview() {
  preview.textContent = nameInput.value.trim() || 'Untitled place';
}
nameInput.addEventListener('input', updatePreview);

compact.addEventListener('click', () => {
  const active = list.classList.toggle('compact');
  compact.setAttribute('aria-pressed', String(active));
  compact.textContent = active ? 'Roomy view' : 'Compact view';
});

const cards = document.querySelectorAll('.item-card');
const selection = document.querySelector('#selection');
const summary = document.querySelector('#summary');

function selectCard(selected) {
  for (const card of cards) {
    const active = card === selected;
    card.classList.toggle('is-selected', active);
    card.querySelector('button').setAttribute('aria-pressed', String(active));
  }
  selection.textContent = selected
    ? 'Selected: ' + selected.querySelector('h3').textContent + ' · ' + selected.querySelector('p').textContent
    : 'No destination selected';
}

function applyFilter(value) {
  let visible = 0;
  for (const card of cards) {
    card.hidden = value !== 'all' && card.dataset.status !== value;
    if (!card.hidden) visible++;
    else if (card.classList.contains('is-selected')) selectCard(null);
  }
  summary.textContent = visible + ' of ' + cards.length + ' places';
}

for (const card of cards) {
  card.querySelector('button').addEventListener('click', () => selectCard(card));
}
document.querySelector('#place-form').addEventListener('submit', event => event.preventDefault());
