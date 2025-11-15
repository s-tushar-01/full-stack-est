const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let posts = []; // in-memory store

// GET all posts (optional)
app.get('/posts', (req, res) => res.json(posts));

// POST a new post
app.post('/post', (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) return res.status(400).json({ error: 'title and body required' });
  const post = { id: Date.now(), title, body };
  posts.push(post);
  res.status(201).json(post);
});

app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));