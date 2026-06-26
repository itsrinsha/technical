const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');
let tasks = require('../data/tasks');

router.use(verifyToken);

router.get('/', (req, res) => {
  const userTasks = tasks.filter(t => t.userId === req.user.id);
  res.json(userTasks);
});

router.post('/', (req, res) => {
  const newTask = {
    id: uuidv4(),
    userId: req.user.id,
    ...req.body
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

router.put('/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (taskIndex === -1) return res.status(404).json({ error: 'Task not found' });

  tasks[taskIndex] = { ...tasks[taskIndex], ...req.body };
  res.json(tasks[taskIndex]);
});

router.delete('/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (taskIndex === -1) return res.status(404).json({ error: 'Task not found' });

  const deletedTask = tasks.splice(taskIndex, 1);
  res.json(deletedTask[0]);
});

module.exports = router;
