// SmartTask State & DOM Manipulation Controller
let tasks = JSON.parse(localStorage.getItem('smartTasks')) || [
  { id: 1, title: 'Implement Semantic HTML5 Layout for Lab File', priority: 'High', completed: true },
  { id: 2, title: 'Build Responsive Bootstrap Landing Page', priority: 'Medium', completed: false },
  { id: 3, title: 'Verify DOM Event Listeners & LocalStorage API', priority: 'High', completed: false }
];

let currentFilter = 'all';

// DOM Element References
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskPriority = document.getElementById('taskPriority');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalCount = document.getElementById('totalTasksCount');
const completedCount = document.getElementById('completedTasksCount');
const completionRate = document.getElementById('completionRate');
const generateAIBtn = document.getElementById('generateAITasksBtn');
const emptyState = document.getElementById('emptyState');

// Initial Render
renderTasks();

// Handle Form Submission (DOM Insertion)
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = taskTitle.value.trim();
  if (!title) return;

  const newTask = {
    id: Date.now(),
    title: title,
    priority: taskPriority.value,
    completed: false
  };

  tasks.unshift(newTask);
  saveAndRender();
  taskTitle.value = '';
});

// Handle AI Task Generation
generateAIBtn.addEventListener('click', () => {
  const suggestions = [
    { title: 'Refactor Express Router & Error Handler Middleware', priority: 'High' },
    { title: 'Integrate Gemini 1.5 Pro API Text Completion Endpoint', priority: 'Medium' },
    { title: 'Run Jest Unit Tests & Postman Documentation Verification', priority: 'Low' }
  ];

  suggestions.forEach((item) => {
    tasks.unshift({
      id: Date.now() + Math.random(),
      title: item.title,
      priority: item.priority,
      completed: false
    });
  });

  saveAndRender();
});

// Handle Filter Switch
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Handle Search Input (Live Filtering)
searchInput.addEventListener('input', () => {
  renderTasks();
});

function saveAndRender() {
  localStorage.setItem('smartTasks', JSON.stringify(tasks));
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = '';
  const query = searchInput.value.toLowerCase();

  const filtered = tasks.filter(task => {
    const matchesFilter = (currentFilter === 'all') ||
      (currentFilter === 'active' && !task.completed) ||
      (currentFilter === 'completed' && task.completed);
    const matchesQuery = task.title.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });

  if (filtered.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
  }

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
        <span class="priority-badge priority-${task.priority}">${task.priority}</span>
        <span class="task-text">${escapeHtml(task.title)}</span>
      </div>
      <div class="task-actions">
        <button class="delete-btn" title="Delete Task"><i class="fas fa-trash-alt"></i></button>
      </div>
    `;

    // Event Listener for Checkbox (DOM state toggle)
    const checkbox = li.querySelector('.task-checkbox');
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      saveAndRender();
    });

    // Event Listener for Delete Button
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveAndRender();
    });

    taskList.appendChild(li);
  });

  updateMetrics();
}

function updateMetrics() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalCount.textContent = total;
  completedCount.textContent = completed;
  completionRate.textContent = `${rate}%`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
