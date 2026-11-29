const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3015;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database Simulation (Notes, Quizzes, Student Profile)
let notes = [
  { id: '1', title: 'Generative AI & LLM Fine-Tuning', content: 'Transformers rely on self-attention mechanisms to weigh token relevance across sequences.', summary: 'Transformers utilize self-attention mechanisms for token sequence evaluation.', date: '2026-11-20' },
  { id: '2', title: 'REST vs GraphQL Microservices', content: 'REST exposes fixed resource endpoints, while GraphQL allows flexible client-defined data querying.', summary: 'REST uses fixed endpoints; GraphQL enables flexible client queries.', date: '2026-11-21' }
];

// GET: All Study Notes
app.get('/api/notes', (req, res) => res.json(notes));

// POST: AI Note Summarization & Save
app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'Title and content required.' });

  const summary = content.length > 80 ? content.slice(0, 75) + '... (AI Synthesized Key Takeaway)' : content;
  const newNote = {
    id: Date.now().toString(),
    title: title.trim(),
    content: content.trim(),
    summary: summary,
    date: new Date().toISOString().split('T')[0]
  };
  notes.unshift(newNote);
  res.status(201).json(newNote);
});

// AI Flashcard Generator Endpoint
app.post('/api/ai/quiz', (req, res) => {
  const { topic } = req.body;
  const quiz = [
    { question: `What is the primary architectural advantage of ${topic || 'Web AI'}?`, options: ['Deterministic rendering', 'Self-optimizing workflows', 'Static file caching'], answer: 1 },
    { question: 'Which HTTP method is idempotent in RESTful systems?', options: ['POST', 'PUT', 'PATCH (Non-idempotent)'], answer: 1 }
  ];
  res.json({ topic: topic || 'Web Engineering', quiz });
});

// Vercel service rewrites preserve the public request path.
// The same app also accepts unprefixed paths for standalone local runs.
const service = express();
service.disable('x-powered-by');
app.disable('x-powered-by');
service.use('/practical-15', app);
service.use(app);
module.exports = service;

if (require.main === module) {
  service.listen(PORT, () => {
    console.log(`Practical 15: Capstone Full Stack App running on http://localhost:${PORT}`);
    console.log(`Student: Shanvi (Roll: 23BCON1740) | JECRC University`);
  });
}
