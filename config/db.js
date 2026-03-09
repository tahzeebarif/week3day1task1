const { v4: uuidv4 } = require('uuid');
let tasks = [
  { id: uuidv4(), title: 'Learn Express', completed: false },
  { id: uuidv4(), title: 'Build a REST API', completed: true },
  { id: uuidv4(), title: 'Write Swagger Docs', completed: false },
];

const getAll = () => tasks;

const getById = (id) => tasks.find((t) => t.id === id);

const create = ({ title, completed = false }) => {
  const task = { id: uuidv4(), title, completed };
  tasks.push(task);
  return task;
};

const update = (id, { title, completed }) => {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  if (title !== undefined) tasks[index].title = title;
  if (completed !== undefined) tasks[index].completed = completed;
  return tasks[index];
};

const remove = (id) => {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  const [deleted] = tasks.splice(index, 1);
  return deleted;
};

const search = (titleQuery) =>
  tasks.filter((t) => t.title.toLowerCase().includes(titleQuery.toLowerCase()));

const getStats = () => ({
  total: tasks.length,
  completed: tasks.filter((t) => t.completed).length,
  pending: tasks.filter((t) => !t.completed).length,
});

module.exports = { getAll, getById, create, update, remove, search, getStats };