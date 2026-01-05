
// Get references to elements
const addTaskBtn = document.getElementById("add-task-btn");
const newTaskInput = document.getElementById("new-task");
const taskList = document.getElementById("task-list");

// Load tasks when page loads
document.addEventListener("DOMContentLoaded", loadTasks);

// Function to add a new task
function addTask() {
  const taskText = newTaskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = { text: taskText, completed: false };
  addTaskToDOM(task);
  saveTaskToLocal(task);
  newTaskInput.value = "";
}

// Function to create a task element in DOM
function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.textContent = task.text;

  if (task.completed) li.classList.add("completed");

  // Create complete and delete buttons
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.classList.add("complete-btn");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete-btn");

  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Complete button event
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateTaskStatus(task.text, li.classList.contains("completed"));
  });

  // Delete button event
  deleteBtn.addEventListener("click", () => {
    li.remove();
    removeTaskFromLocal(task.text);
  });
}

// Save task to localStorage
function saveTaskToLocal(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => addTaskToDOM(task));
}

// Remove a task from localStorage
function removeTaskFromLocal(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => t.text !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update task status (complete/incomplete)
function updateTaskStatus(taskText, isCompleted) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map((t) => {
    if (t.text === taskText) t.completed = isCompleted;
    return t;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task when button clicked
addTaskBtn.addEventListener("click", addTask);

// Add task when Enter key is pressed
newTaskInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") addTask();
});
// Clear all tasks
const clearAllBtn = document.getElementById("clear-all-btn");
clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    localStorage.removeItem("tasks");
    taskList.innerHTML = "";
  }
});
