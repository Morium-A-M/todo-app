// ui.js - builds and updates the HTML only. No fetch here.
const list = document.getElementById("todo-list");
const message = document.getElementById("message");
const count = document.getElementById("count");
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");

export function showMessage(text) {
  message.textContent = text;
}

export function renderTodos(todos) {
  list.innerHTML = "";
  for (const todo of todos) {
    const li = document.createElement("li");
    li.className = todo.completed ? "done" : "";
    li.innerHTML = `<input type="checkbox" data-action="toggle" data-id="${todo.id}">
      <span></span>
      <button data-action="delete" data-id="${todo.id}">Delete</button>`;
    li.querySelector("span").textContent = todo.title;
    li.querySelector("input").checked = todo.completed;
    list.append(li);
  }
  const done = todos.filter((t) => t.completed).length;
  count.textContent = todos.length ? `${done} of ${todos.length} completed` : "";
  message.textContent = todos.length ? "" : "No tasks yet. Add one above.";
}

export function clearInput() {
  input.value = "";
}

export function onFormSubmit(handler) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handler(input.value);
  });
}

export function onListClick(handler) {
  list.addEventListener("click", (event) => {
    const { action, id } = event.target.dataset;
    if (action) handler(action, Number(id));
  });
}