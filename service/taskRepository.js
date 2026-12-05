const db = require('../backend/db');

db.exec(`CREATE TABLE IF NOT EXISTS tasks (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  title      TEXT NOT NULL,
  is_done    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
)`);

const toTask = (row) => ({
  id: row.id,
  title: row.title,
  isDone: row.is_done === 1,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

function findAll() {
  return db.prepare('SELECT * FROM tasks ORDER BY id').all().map(toTask);
}

function findById(id) {
  const row = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  return row ? toTask(row) : null;
}

function create(task) {
  const result = db
    .prepare('INSERT INTO tasks (title, is_done, created_at, updated_at) VALUES (?, ?, ?, ?)')
    .run(task.title, task.isDone ? 1 : 0, task.createdAt, task.updatedAt);
  return findById(Number(result.lastInsertRowid));
}

function update(task) {
  db.prepare('UPDATE tasks SET title = ?, is_done = ?, updated_at = ? WHERE id = ?')
    .run(task.title, task.isDone ? 1 : 0, task.updatedAt, task.id);
  return findById(task.id);
}

function remove(id) {
  return db.prepare('DELETE FROM tasks WHERE id = ?').run(id).changes > 0;
}

module.exports = { findAll, findById, create, update, remove };