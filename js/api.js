// api.js - talks to the API only. No document here.
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTodos() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Request failed");
  return await response.json();
}