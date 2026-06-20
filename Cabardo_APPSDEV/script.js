const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const message = document.getElementById('message');
const taskList = document.getElementById('task-list');
const STORAGE_KEY = 'todoTasks';

let tasks = [];

function loadTasks() {
  const storedTasks = localStorage.getItem(STORAGE_KEY);
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function displayMessage(text) {
  message.textContent = text;
  if (text) {
    setTimeout(() => {
      message.textContent = '';
    }, 2500);
  }
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const listItem = document.createElement('li');
    listItem.className = 'task-item';
    listItem.dataset.id = task.id;

    const taskText = document.createElement('p');
    taskText.className = 'task-text';
    taskText.textContent = task.text;
    taskText.tabIndex = 0;

    if (task.completed) {
      taskText.classList.add('completed');
    }

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete ${task.text}`);

    listItem.appendChild(taskText);
    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);
  });
}

function addTask(event) {
  event.preventDefault();
  const text = taskInput.value.trim();

  if (!text) {
    displayMessage('Please enter a task before adding.');
    return;
  }

  const newTask = {
    id: Date.now().toString(),
    text,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskInput.value = '';
}

function toggleTaskCompletion(taskId) {
  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  saveTasks();
  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
}

function handleTaskListClick(event) {
  const taskItem = event.target.closest('.task-item');
  if (!taskItem) return;

  const taskId = taskItem.dataset.id;

  if (event.target.classList.contains('delete-btn')) {
    deleteTask(taskId);
    return;
  }

  const clickedText = event.target.closest('.task-text');
  if (clickedText) {
    toggleTaskCompletion(taskId);
  }
}

taskForm.addEventListener('submit', addTask);
taskList.addEventListener('click', handleTaskListClick);

loadTasks();
renderTasks();
