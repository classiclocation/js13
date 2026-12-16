const search = document.querySelector('#search');
const filter = document.querySelector('#filter');
const cards = document.querySelectorAll('article');
const dialog = document.querySelector('dialog');
const form = document.querySelector('form');
const title = document.querySelector('#title');
const description = document.querySelector('#description');
const taskStatus = document.querySelector('#status');

let selectedCard;

function showTasks() {
  const query = search.value.trim().toLowerCase();

  cards.forEach(card => {
    const text = card.querySelector('h2').textContent + ' ' + card.querySelector('p').textContent;
    const status = card.querySelector('span').textContent;
    const matchesText = text.toLowerCase().includes(query);
    const matchesStatus = filter.value === '' || filter.value === status;
    card.hidden = !matchesText || !matchesStatus;
  });
}

search.addEventListener('input', showTasks);
filter.addEventListener('change', showTasks);

cards.forEach(card => {
  card.addEventListener('click', () => {
    selectedCard = card;
    title.value = card.querySelector('h2').textContent;
    description.value = card.querySelector('p').textContent;
    taskStatus.value = card.querySelector('span').textContent;
    dialog.showModal();
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!title.value.trim()) {
    alert('Please enter task title');
    return;
  }

  selectedCard.querySelector('h2').textContent = title.value.trim();
  selectedCard.querySelector('p').textContent = description.value.trim();
  selectedCard.querySelector('span').textContent = taskStatus.value;
  dialog.close();
  showTasks();
});

document.querySelector('#cancel').addEventListener('click', () => {
  dialog.close();
});
