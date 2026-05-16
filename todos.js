function toggleTodo(id) {
  const todo = STATE.todos.find(t => t.id === id);
  if (!todo) return;

  if (!todo.done) {
    todo.done = true;
    addXP(todo.xp);
  }

  saveState();
  renderTodos();
}

function deleteTodo(id) {
  STATE.todos = STATE.todos.filter(t => t.id !== id);
  saveState();
  renderTodos();
}