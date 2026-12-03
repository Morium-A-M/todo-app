# To-Do App

A to-do list made with plain HTML, CSS and JavaScript. It loads 10 tasks from a
public API and lets you add, complete and delete tasks. It shows a count
("X of Y completed") and handles loading, error and empty states.
Changes live in memory only, so a refresh reloads the tasks from the API.

**API used:** https://jsonplaceholder.typicode.com/todos?_limit=10

**What each JavaScript file does:**
- `js/api.js` - fetches the tasks from the API. It never touches the page.
- `js/ui.js` - builds and updates the HTML. It never calls fetch.
- `js/main.js` - keeps the task list and connects the other two with import/export.

**Run it:** open the folder in VS Code and click "Go Live" (Live Server).