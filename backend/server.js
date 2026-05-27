// ─────────────────────────────────────────────────
//  TaskFlow — Backend API  (Node.js / Express)
// ─────────────────────────────────────────────────

const express = require('express');
const app     = express();
const PORT    = process.env.PORT || 3000;

app.use(express.json());

// In-memory task store (replace with DB/Redis in production)
let tasks = [
  { id: 1, text: 'Write Dockerfile',          tag: 'work',  done: true  },
  { id: 2, text: 'Set up GitHub Actions',      tag: 'work',  done: true  },
  { id: 3, text: 'Configure docker-compose',   tag: 'work',  done: false },
  { id: 4, text: 'Add container health checks',tag: 'work',  done: false },
];
let nextId = 5;

// ── Health check (required by Docker HEALTHCHECK + CI) ──
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'taskflow-api', uptime: process.uptime() });
});

// ── GET all tasks ──────────────────────────────────────
app.get('/api/tasks', (_req, res) => {
  res.json(tasks);
});

// ── POST create task ───────────────────────────────────
app.post('/api/tasks', (req, res) => {
  const { text, tag = 'work' } = req.body;
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'text is required' });
  }
  const task = { id: nextId++, text: text.trim(), tag, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

// ── PATCH toggle task ──────────────────────────────────
app.patch('/api/tasks/:id', (req, res) => {
  const id   = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  task.done = !task.done;
  res.json(task);
});

// ── DELETE task ────────────────────────────────────────
app.delete('/api/tasks/:id', (req, res) => {
  const id  = parseInt(req.params.id);
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  tasks.splice(idx, 1);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`[TaskFlow API] Listening on port ${PORT}`);
});
