const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const app = express();
const path = require("path");

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "todo_db",   // ←ここをTodo_DBにする
  password: "yuketo1154",
  port: 5432,
});

// GET /api/tasks
app.get('/api/tasks', async (req, res) => {
  const result = await pool.query('SELECT * FROM tasks ORDER BY id ASC');
  res.json(result.rows);
});

// GET /api/tasks/:id
app.get('/api/tasks/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [req.params.id]);
  res.json(result.rows[0]);
});

// POST /api/tasks
app.post('/api/tasks', async (req, res) => {
  const { title, status } = req.body;
  const result = await pool.query(
    'INSERT INTO tasks (title, status, created_at) VALUES ($1, $2, NOW()) RETURNING *',
    [title, status]
  );
  res.status(201).json(result.rows[0]);
});

// PUT /api/tasks/:id
app.put('/api/tasks/:id', async (req, res) => {
  const { title, status } = req.body;
  const result = await pool.query(
    'UPDATE tasks SET title = $1, status = $2 WHERE id = $3 RETURNING *',
    [title, status, req.params.id]
  );
  res.json(result.rows[0]);
});

// DELETE /api/tasks/:id
app.delete('/api/tasks/:id', async (req, res) => {
  await pool.query('DELETE FROM tasks WHERE id = $1', [req.params.id]);
  res.status(204).send();
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));