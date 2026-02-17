// Add a new task
function addTask(columnId) {
  const input = document.getElementById(`${columnId}-input`);
  const value = input.value.trim();
  if (!value) return;

  const task = document.createElement('div');
  task.className = 'task';
  task.textContent = value;
  task.draggable = true;

  task.addEventListener('dragstart', dragStart);

  document.getElementById(`${columnId}-list`).appendChild(task);
  input.value = '';
}

// Drag & Drop
let draggedTask = null;

function dragStart(e) {
  draggedTask = e.target;
}

const columns = document.querySelectorAll('.task-list');

columns.forEach(col => {
  col.addEventListener('dragover', e => e.preventDefault());
  col.addEventListener('drop', e => {
    e.preventDefault();
    if (draggedTask) {
      col.appendChild(draggedTask);
      draggedTask = null;
    }
  });
});
