import {
  addTodo,
  toggleTodo,
  deleteTodo,
  filterTodos,
  countTodos,
  reorderTodos,
} from './todo.js';

const STORAGE_KEY = 'todoApp.state.v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { todos: [], filter: 'all' };
    const parsed = JSON.parse(raw);
    return {
      todos: Array.isArray(parsed.todos) ? parsed.todos : [],
      filter: ['all', 'active', 'completed'].includes(parsed.filter) ? parsed.filter : 'all',
    };
  } catch {
    return { todos: [], filter: 'all' };
  }
}

function saveState(s) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ todos: s.todos, filter: s.filter }));
  } catch {}
}

let state = loadState();

const form = document.getElementById('add-form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const counter = document.getElementById('counter');
const filters = document.getElementById('filters');

function setState(next) {
  state = next;
  saveState(state);
  render();
}

function render() {
  const visible = filterTodos(state.todos, state.filter);
  list.replaceChildren(...visible.map(renderItem));

  const { active, completed, total } = countTodos(state.todos);
  counter.textContent = `남은 항목: ${active}개 / 완료: ${completed}개 / 전체: ${total}개`;

  for (const btn of filters.querySelectorAll('button')) {
    const isActive = btn.dataset.filter === state.filter;
    btn.className = `rounded px-3 py-1 ${isActive ? 'bg-slate-200' : 'bg-slate-100'}`;
  }
}

function renderItem(todo) {
  const li = document.createElement('li');
  li.className =
    'flex items-center gap-2 rounded border border-slate-200 px-3 py-2';
  li.draggable = true;
  li.dataset.id = todo.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;
  checkbox.addEventListener('change', () =>
    setState({ ...state, todos: toggleTodo(state.todos, todo.id) })
  );

  const label = document.createElement('span');
  label.textContent = todo.text;
  label.className = `flex-1 cursor-pointer ${todo.completed ? 'line-through text-slate-400' : ''}`;
  label.addEventListener('click', () =>
    setState({ ...state, todos: toggleTodo(state.todos, todo.id) })
  );

  const del = document.createElement('button');
  del.type = 'button';
  del.textContent = '삭제';
  del.className = 'rounded bg-red-500 px-2 py-1 text-xs text-white hover:bg-red-600';
  del.addEventListener('click', () =>
    setState({ ...state, todos: deleteTodo(state.todos, todo.id) })
  );

  li.append(checkbox, label, del);

  li.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', todo.id);
    e.dataTransfer.effectAllowed = 'move';
  });
  li.addEventListener('dragover', (e) => e.preventDefault());
  li.addEventListener('drop', (e) => {
    e.preventDefault();
    const fromId = e.dataTransfer.getData('text/plain');
    if (!fromId) return;
    setState({ ...state, todos: reorderTodos(state.todos, fromId, todo.id) });
  });

  return li;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value;
  const next = addTodo(state.todos, text);
  if (next.length === state.todos.length) return;
  setState({ ...state, todos: next });
  input.value = '';
});

filters.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-filter]');
  if (!btn) return;
  setState({ ...state, filter: btn.dataset.filter });
});

render();
