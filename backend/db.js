const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(path.join(__dirname, 'data.db'));

db.exec(`CREATE TABLE IF NOT EXISTS items (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL
)`);

// тестові рядки додаються лише в порожню таблицю
const { count } = db.prepare('SELECT COUNT(*) AS count FROM items').get();
if (count === 0) {
  const insert = db.prepare('INSERT INTO items (name) VALUES (?)');
  ['Обрати тему проєкту', 'Створити репозиторій', 'Підняти сервер'].forEach((n) => insert.run(n));
}

module.exports = db;
