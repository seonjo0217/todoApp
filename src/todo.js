export function addTodo(todos, text) {
  if (text.trim() === '') return [...todos];
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  return [...todos, { id, text, completed: false, order: todos.length }];
}

export function toggleTodo(todos, id) {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
}

export function deleteTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

export function filterTodos(todos, filter) {
  if (filter === 'active') return todos.filter((t) => !t.completed);
  if (filter === 'completed') return todos.filter((t) => t.completed);
  return [...todos];
}

export function countTodos(todos) {
  const completed = todos.filter((t) => t.completed).length;
  return { active: todos.length - completed, completed, total: todos.length };
}

export function reorderTodos(todos, fromId, toId) {
  if (fromId === toId) return [...todos];
  const fromIndex = todos.findIndex((t) => t.id === fromId);
  const toIndex = todos.findIndex((t) => t.id === toId);
  if (fromIndex === -1 || toIndex === -1) return [...todos];
  const next = [...todos];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}
