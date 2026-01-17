const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const showDateBtn = document.getElementById('showDateBtn');
const dateDisplay = document.getElementById('dateDisplay');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask();
});

showDateBtn.addEventListener('click', () => {
  const now = new Date();
  dateDisplay.textContent = now.toLocaleString();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = taskText;
  span.addEventListener('click', () => {
    span.classList.toggle('completed');
  });

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit ✏️';
  editBtn.addEventListener('click', () => {
    const newText = prompt('Edit task:', span.textContent);
    if (newText !== null && newText.trim() !== '') {
      span.textContent = newText.trim();
    }
  });

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete ❌';
  delBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(delBtn);
  taskList.appendChild(li);
  taskInput.value = '';     
}
taskInput.focus();
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const start = taskInput.selectionStart;
    const end = taskInput.selectionEnd;
    taskInput.value = taskInput.value.substring(0, start) + '  ' + taskInput.value.substring(end);
    taskInput.selectionStart = taskInput.selectionEnd = start + 2;
  }
});
taskInput.addEventListener('input', () => {
  taskInput.style.height = 'auto';
  taskInput.style.height = taskInput.scrollHeight + 'px';
});
taskInput.style.overflowY = 'hidden';
taskInput.style.resize = 'none';
taskInput.style.height = 'auto';
taskInput.style.height = taskInput.scrollHeight + 'px'; 



