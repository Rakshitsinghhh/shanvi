const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3007;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory course repository
let courses = [
  { id: '101', code: 'CS-701', title: 'Web Development Using AI', instructor: 'Dr. Sharma', credits: 2, enrolled: 65 },
  { id: '102', code: 'AI-702', title: 'Neural Networks & LLMs', instructor: 'Prof. Verma', credits: 4, enrolled: 58 },
  { id: '103', code: 'CS-703', title: 'Cloud Microservices', instructor: 'Dr. Gupta', credits: 3, enrolled: 72 }
];

// REST Endpoints
// GET /api/courses
app.get('/api/courses', (req, res) => {
  const { code } = req.query;
  if (code) {
    return res.json(courses.filter(c => c.code.toLowerCase().includes(code.toLowerCase())));
  }
  res.status(200).json({ success: true, count: courses.length, data: courses });
});

// GET /api/courses/:id
app.get('/api/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ success: false, error: 'Course not found' });
  res.status(200).json({ success: true, data: course });
});

// POST /api/courses
app.post('/api/courses', (req, res) => {
  const { code, title, instructor, credits } = req.body;
  if (!code || !title) {
    return res.status(400).json({ success: false, error: 'Code and title are mandatory.' });
  }
  const newCourse = {
    id: (Date.now() % 10000).toString(),
    code: code.toUpperCase().trim(),
    title: title.trim(),
    instructor: instructor ? instructor.trim() : 'Staff',
    credits: parseInt(credits) || 3,
    enrolled: 0
  };
  courses.push(newCourse);
  res.status(201).json({ success: true, message: 'Course created', data: newCourse });
});

// PUT /api/courses/:id
app.put('/api/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ success: false, error: 'Course not found' });

  const { title, instructor, credits, enrolled } = req.body;
  if (title) course.title = title;
  if (instructor) course.instructor = instructor;
  if (credits) course.credits = parseInt(credits);
  if (enrolled !== undefined) course.enrolled = parseInt(enrolled);

  res.status(200).json({ success: true, message: 'Course updated', data: course });
});

// DELETE /api/courses/:id
app.delete('/api/courses/:id', (req, res) => {
  const idx = courses.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, error: 'Course not found' });

  const deleted = courses.splice(idx, 1);
  res.status(200).json({ success: true, message: 'Course deleted', data: deleted[0] });
});

// Vercel service rewrites preserve the public request path.
// The same app also accepts unprefixed paths for standalone local runs.
const service = express();
service.disable('x-powered-by');
app.disable('x-powered-by');
service.use('/practical-07', app);
service.use(app);
module.exports = service;

if (require.main === module) {
  service.listen(PORT, () => {
    console.log(`Practical 07: REST API Server running on http://localhost:${PORT}`);
    console.log(`Open in browser to use interactive API tester and documentation`);
  });
}
