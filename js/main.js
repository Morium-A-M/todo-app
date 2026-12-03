// main.js - holds the data and connects api.js and ui.js.
import { fetchTodos } from "./api.js";
import { showMessage, renderTodos, clearInput, onFormSubmit, onListClick } from "./ui.js";

let todos = [];

async function loadTodos() {
  showMessage("Loading tasks...");
  try {
    todos = await fetchTodos();
    renderTodos(todos);
  } catch (error) {
    showMessage("Could not load tasks. Check your internet and refresh.");
  }
}

onFormSubmit((text) => {
  const title = text.trim();
  if (title === "") {
    showMessage("Please type a task first.");
    return;
  }
  todos.push({ id: Date.now(), title: title, completed: false });
  clearInput();
  renderTodos(todos);
});

onListClick((action, id) => {
  if (action === "toggle") {
    const todo = todos.find((t) => t.id === id);
    todo.completed = !todo.completed;
  }
  if (action === "delete") {
    todos = todos.filter((t) => t.id !== id);
  }
  renderTodos(todos);
});

loadTodos();