const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3008;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database Repository (MongoDB schema interface with memory fallback)
let students = [
  { id: '1', rollNo: '23BCON1740', name: 'Shanvi', department: 'Computer Science & Engineering', semester: 'VII', cgpa: 9.2, attendance: 94 },
  { id: '2', rollNo: '23bcon0726', name: 'Aarav Sharma', department: 'AI & Data Science', semester: 'VII', cgpa: 8.8, attendance: 89 },
  { id: '3', rollNo: '23bcon0727', name: 'Priya Meena', department: 'Information Technology', semester: 'VII', cgpa: 9.4, attendance: 96 }
];

// GET: All students with department / roll filter
app.get('/api/students', (req, res) => {
  const { search, dept } = req.query;
  let result = [...students];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(s => s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q));
  }
  if (dept && dept !== 'All') {
    result = result.filter(s => s.department === dept);
  }
  res.json(result);
});

// POST: Add new student
app.post('/api/students', (req, res) => {
  const { rollNo, name, department, semester, cgpa, attendance } = req.body;
  if (!rollNo || !name) {
    return res.status(400).json({ error: 'Roll number and student name are required.' });
  }

  const newStudent = {
    id: Date.now().toString(),
    rollNo: rollNo.trim(),
    name: name.trim(),
    department: department || 'CSE',
    semester: semester || 'VII',
    cgpa: parseFloat(cgpa) || 8.0,
    attendance: parseInt(attendance) || 85
  };
  students.unshift(newStudent);
  res.status(201).json(newStudent);
});

// PUT: Update student record
app.put('/api/students/:id', (req, res) => {
  const idx = students.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Student not found' });

  const { name, department, semester, cgpa, attendance } = req.body;
  students[idx] = {
    ...students[idx],
    name: name || students[idx].name,
    department: department || students[idx].department,
    semester: semester || students[idx].semester,
    cgpa: cgpa !== undefined ? parseFloat(cgpa) : students[idx].cgpa,
    attendance: attendance !== undefined ? parseInt(attendance) : students[idx].attendance
  };
  res.json(students[idx]);
});

// DELETE: Remove student
app.delete('/api/students/:id', (req, res) => {
  const idx = students.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Student not found' });
  const removed = students.splice(idx, 1);
  res.json({ message: 'Record deleted', data: removed[0] });
});

// Vercel service rewrites preserve the public request path.
// The same app also accepts unprefixed paths for standalone local runs.
const service = express();
service.disable('x-powered-by');
app.disable('x-powered-by');
service.use('/practical-08', app);
service.use(app);
module.exports = service;

if (require.main === module) {
  service.listen(PORT, () => {
    console.log(`Practical 08: Student Management System running on http://localhost:${PORT}`);
  });
}
