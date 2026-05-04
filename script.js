let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  tasks.push({
    id: Date.now(),
    text: text,
    completed: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
}


function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "pending") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.style.display="flex"
    li.style.textAlign="center"
    li.style.marginTop="10px"
    li.innerHTML = (task.completed?
      `<input type="checkbox" id=${task.id} onclick="toggleTask(${task.id})" class="${task.completed ? 'completed' : ''} need"  checked>`
      :`<input type="checkbox" id=${task.id} onclick="toggleTask(${task.id})" class="${task.completed ? 'completed' : ''} need">`)
    +`<label for=${task.id}>${task.text}</label>
    <button onclick="deleteTask(${task.id})">❌</button>`
    list.appendChild(li);
  });
}


function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  saveTasks();
  renderTasks();
}


function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}


function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}

renderTasks();
