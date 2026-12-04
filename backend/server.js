const path = require('node:path');
const express = require('express');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, '..', 'client')));

app.get('/items', (req, res) => {
  try {
    res.json(db.prepare('SELECT id, name FROM items ORDER BY id').all());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'database_error' });
  }
});

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));