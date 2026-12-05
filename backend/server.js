const path = require('node:path');
const express = require('express');
const db = require('./db');
const repository = require('../service/taskRepository');
const createTaskService = require('../service/taskService');
const createTasksRouter = require('../api/tasksRouter');
const errorHandler = require('../api/errorHandler');
const requestId = require('../api/requestId');


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'client')));
app.use(requestId);
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/items', (req, res) => {
  res.json(db.prepare('SELECT id, name FROM items ORDER BY id').all());
});

app.use('/tasks', createTasksRouter(createTaskService(repository)));
app.use(errorHandler);
app.use('/tasks', createTasksRouter(createTaskService(repository)));

app.use(errorHandler);

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));