const defaultUser = {
  username: "admin",
  password: "admin123",
};

function login() {
  const username = document.getElementById("username")?.value.trim();
  const password = document.getElementById("password")?.value;

  if (username === defaultUser.username && password === defaultUser.password) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "tracker.html";
  } else {
    document.getElementById("login-error").textContent = "Invalid credentials";
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

function checkAuth() {
  if (!localStorage.getItem("loggedInUser")) {
    window.location.href = "index.html";
  }
}

function addTask() {
  const title = document.getElementById("task-title").value.trim();
  const desc = document.getElementById("task-desc").value.trim();
  const date = document.getElementById("task-date").value;

  if (!title || !date) return;

  const tasks = getTasks();
  tasks.push({ title, desc, date, done: false });
  saveTasks(tasks);
  renderTasks();

  document.getElementById("task-title").value = "";
  document.getElementById("task-desc").value = "";
  document.getElementById("task-date").value = "";
}

function toggleDone(index) {
  const tasks = getTasks();
  tasks[index].done = !tasks[index].done;
  saveTasks(tasks);
  renderTasks();
}

function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

function getTasks() {
  const user = localStorage.getItem("loggedInUser");
  const data = localStorage.getItem(`tasks_${user}`);
  return data ? JSON.parse(data) : [];
}

function saveTasks(tasks) {
  const user = localStorage.getItem("loggedInUser");
  localStorage.setItem(`tasks_${user}`, JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById("task-list");
  if (!taskList) return;
  const tasks = getTasks();
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.done ? "task-done" : "";
    li.innerHTML = `
      <div>
        <strong>${task.title}</strong>
        <span>${task.desc || "No description"}</span>
        <span>Due: ${task.date}</span>
      </div>
      <div>
        <button class="done" onclick="toggleDone(${index})">${
      task.done ? "Undo" : "Done"
    }</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

window.onload = () => {
  if (window.location.pathname.includes("tracker.html")) {
    checkAuth();
    renderTasks();
  }
};
