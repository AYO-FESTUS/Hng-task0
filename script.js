const checkbox = document.getElementById('complete-check');
const card = document.querySelector('.todo-card');
const statusEl = document.querySelector('[data-testid="test-todo-status"]');
const timeEl = document.getElementById('time-remaining');

checkbox.addEventListener('change', () => {
  const isDone = checkbox.checked;

  card.classList.toggle('completed', isDone);

  statusEl.textContent = isDone ? 'Done' : 'Pending';

  statusEl.classList.remove('done', 'pending');
  statusEl.classList.add(isDone ? 'done' : 'pending');
});

document.querySelector('[data-testid="test-todo-edit-button"]')
  .addEventListener('click', () => alert('Edit clicked'));

document.querySelector('[data-testid="test-todo-delete-button"]')
  .addEventListener('click', () => alert('Delete clicked'));

function updateTimeRemaining() {
  const dueDate = new Date('2026-04-20T18:00:00');
  const now = new Date();
  const diffMs = dueDate - now;
  const diffHours = diffMs / (1000 * 60 * 60);

  let text = '';

  if (diffMs <= 0) {
    text = "Overdue!";
  } else if (diffHours < 24) {
    text = `Due in ${Math.floor(diffHours)} hours`;
  } else {
    const days = Math.ceil(diffHours / 24);
    text = `Due in ${days} days`;
  }

  timeEl.textContent = text;
}

updateTimeRemaining();
setInterval(updateTimeRemaining, 60000);
