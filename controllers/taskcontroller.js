const db = require('../config/db');
const { sendSuccess, sendError } = require('../middlewares/responseHelper');

// GET 
const getAllTasks = (req, res) => {
  const { title } = req.query;
  const tasks = title ? db.search(title) : db.getAll();
  sendSuccess(res, 200, tasks, `${tasks.length} task(s) found`);
};
const getTaskById = (req, res) => {
  const task = db.getById(req.params.id);
  if (!task) return sendError(res, 404, 'Task not found');
  sendSuccess(res, 200, task, 'Task retrieved successfully');
};

const createTask = (req, res) => {
  const { title, completed } = req.body;
  
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return sendError(res, 400, 'title is required and must be a non-empty string');
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return sendError(res, 400, 'completed must be a boolean');
  }

  const task = db.create({ title: title.trim(), completed });
  sendSuccess(res, 201, task, 'Task created successfully');
};

const updateTask = (req, res) => {
  const { title, completed } = req.body;

  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return sendError(res, 400, 'title must be a non-empty string');
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return sendError(res, 400, 'completed must be a boolean');
  }

  const task = db.update(req.params.id, {
    title: title?.trim(),
    completed,
  });

  if (!task) return sendError(res, 404, 'Task not found');
  sendSuccess(res, 200, task, 'Task updated successfully');
};

const deleteTask = (req, res) => {
  const task = db.remove(req.params.id);
  if (!task) return sendError(res, 404, 'Task not found');
  sendSuccess(res, 200, task, 'Task deleted successfully');
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };