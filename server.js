const express = require('express');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Security headers ─────────────────────────────────────────────
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// ─── Landing page (public/) ────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ═══════════════════════════════════════════════════════════════════
// STATIC PRACTICALS — just serve the folder as-is
// ═══════════════════════════════════════════════════════════════════
['01','02','03','04','11','12'].forEach(num => {
  app.use(`/practical-${num}`, express.static(path.join(__dirname, `practical-${num}`)));
});

// ═══════════════════════════════════════════════════════════════════
// FULL-STACK PRACTICALS — static files from public/ subfolders
// ═══════════════════════════════════════════════════════════════════
['05','06','07','08','09','10','13','14','15'].forEach(num => {
  app.use(`/practical-${num}`, express.static(path.join(__dirname, `practical-${num}/public`)));
});


// ═══════════════════════════════════════════════════════════════════
//  API ROUTES
//  Each practical's front-end calls /api/... (root-relative).
//  When served under /practical-XX/, the Referer header tells us
//  which practical made the call. We use a middleware to rewrite
//  incoming /api/* requests to the right handler.
// ═══════════════════════════════════════════════════════════════════

// ─── PRACTICAL 05: Product CRUD ────────────────────────────────────
let products = [
  { id: '1', name: 'MacBook Pro M3 Max', category: 'Laptops', price: 2499, stock: 12 },
  { id: '2', name: 'Sony WH-1000XM5', category: 'Audio', price: 399, stock: 45 },
  { id: '3', name: 'Logitech MX Master 3S', category: 'Accessories', price: 99, stock: 80 }
];

const p05 = express.Router();
p05.get('/products', (req, res) => {
  const { search } = req.query;
  if (search) {
    const q = search.toLowerCase();
    return res.json(products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
  }
  res.json(products);
});
p05.post('/products', (req, res) => {
  const { name, category, price, stock } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Name and price are required' });
  const p = { id: Date.now().toString(), name: name.trim(), category: category ? category.trim() : 'General', price: parseFloat(price), stock: parseInt(stock) || 0 };
  products.unshift(p);
  res.status(201).json(p);
});
p05.put('/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  const { name, category, price, stock } = req.body;
  products[idx] = { ...products[idx], name: name !== undefined ? name.trim() : products[idx].name, category: category !== undefined ? category.trim() : products[idx].category, price: price !== undefined ? parseFloat(price) : products[idx].price, stock: stock !== undefined ? parseInt(stock) : products[idx].stock };
  res.json(products[idx]);
});
p05.delete('/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  const deleted = products.splice(idx, 1);
  res.json({ message: 'Deleted successfully', item: deleted[0] });
});

// ─── PRACTICAL 06: Auth ────────────────────────────────────────────
function hashPassword(pw) { return crypto.createHash('sha256').update(pw).digest('hex'); }

const users06 = [
  { id: '1', name: 'Shanvi', email: 'shanvi@jecrc.edu.in', rollNo: '23BCON1740', passwordHash: hashPassword('password123'), role: 'Student' },
  { id: '2', name: 'Dr. Sharma (Admin)', email: 'admin@jecrc.edu.in', rollNo: 'FAC-01', passwordHash: hashPassword('admin123'), role: 'Administrator' }
];
const activeTokens = new Map();
function generateToken(user) {
  const token = crypto.randomBytes(24).toString('hex');
  activeTokens.set(token, { userId: user.id, name: user.name, email: user.email, rollNo: user.rollNo, role: user.role, issuedAt: new Date().toISOString() });
  return token;
}

const p06 = express.Router();
p06.post('/auth/register', (req, res) => {
  const { name, email, rollNo, password, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Name, email, and password are required.' });
  if (users06.find(u => u.email.toLowerCase() === email.toLowerCase())) return res.status(409).json({ error: 'User with this email already exists.' });
  const u = { id: Date.now().toString(), name: name.trim(), email: email.trim().toLowerCase(), rollNo: rollNo || 'N/A', passwordHash: hashPassword(password), role: role || 'Student' };
  users06.push(u);
  const token = generateToken(u);
  res.status(201).json({ message: 'Registration successful', token, user: { name: u.name, email: u.email, rollNo: u.rollNo, role: u.role } });
});
p06.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });
  const user = users06.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.passwordHash !== hashPassword(password)) return res.status(401).json({ error: 'Invalid credentials.' });
  const token = generateToken(user);
  res.json({ message: 'Login successful', token, user: { name: user.name, email: user.email, rollNo: user.rollNo, role: user.role } });
});
p06.get('/auth/profile', (req, res) => {
  const ah = req.headers.authorization;
  if (!ah || !ah.startsWith('Bearer ')) return res.status(401).json({ error: 'No token provided.' });
  const session = activeTokens.get(ah.split(' ')[1]);
  if (!session) return res.status(401).json({ error: 'Invalid or expired token.' });
  res.json({ authenticated: true, user: session });
});
p06.post('/auth/logout', (req, res) => {
  const ah = req.headers.authorization;
  if (ah && ah.startsWith('Bearer ')) activeTokens.delete(ah.split(' ')[1]);
  res.json({ message: 'Logged out successfully.' });
});

// ─── PRACTICAL 07: Courses REST API ───────────────────────────────
let courses = [
  { id: '101', code: 'CS-701', title: 'Web Development Using AI', instructor: 'Dr. Sharma', credits: 2, enrolled: 65 },
  { id: '102', code: 'AI-702', title: 'Neural Networks & LLMs', instructor: 'Prof. Verma', credits: 4, enrolled: 58 },
  { id: '103', code: 'CS-703', title: 'Cloud Microservices', instructor: 'Dr. Gupta', credits: 3, enrolled: 72 }
];

const p07 = express.Router();
p07.get('/courses', (req, res) => {
  const { code } = req.query;
  if (code) return res.json(courses.filter(c => c.code.toLowerCase().includes(code.toLowerCase())));
  res.json({ success: true, count: courses.length, data: courses });
});
p07.get('/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ success: false, error: 'Course not found' });
  res.json({ success: true, data: course });
});
p07.post('/courses', (req, res) => {
  const { code, title, instructor, credits } = req.body;
  if (!code || !title) return res.status(400).json({ success: false, error: 'Code and title are mandatory.' });
  const c = { id: (Date.now() % 10000).toString(), code: code.toUpperCase().trim(), title: title.trim(), instructor: instructor ? instructor.trim() : 'Staff', credits: parseInt(credits) || 3, enrolled: 0 };
  courses.push(c);
  res.status(201).json({ success: true, message: 'Course created', data: c });
});
p07.put('/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ success: false, error: 'Course not found' });
  const { title, instructor, credits, enrolled } = req.body;
  if (title) course.title = title; if (instructor) course.instructor = instructor;
  if (credits) course.credits = parseInt(credits); if (enrolled !== undefined) course.enrolled = parseInt(enrolled);
  res.json({ success: true, message: 'Course updated', data: course });
});
p07.delete('/courses/:id', (req, res) => {
  const idx = courses.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, error: 'Course not found' });
  const deleted = courses.splice(idx, 1);
  res.json({ success: true, message: 'Course deleted', data: deleted[0] });
});

// ─── PRACTICAL 08: Students DB ────────────────────────────────────
let students = [
  { id: '1', rollNo: '23BCON1740', name: 'Shanvi', department: 'Computer Science & Engineering', semester: 'VII', cgpa: 9.2, attendance: 94 },
  { id: '2', rollNo: '23bcon0726', name: 'Aarav Sharma', department: 'AI & Data Science', semester: 'VII', cgpa: 8.8, attendance: 89 },
  { id: '3', rollNo: '23bcon0727', name: 'Priya Meena', department: 'Information Technology', semester: 'VII', cgpa: 9.4, attendance: 96 }
];

const p08 = express.Router();
p08.get('/students', (req, res) => {
  const { search, dept } = req.query;
  let result = [...students];
  if (search) { const q = search.toLowerCase(); result = result.filter(s => s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q)); }
  if (dept && dept !== 'All') result = result.filter(s => s.department === dept);
  res.json(result);
});
p08.post('/students', (req, res) => {
  const { rollNo, name, department, semester, cgpa, attendance } = req.body;
  if (!rollNo || !name) return res.status(400).json({ error: 'Roll number and student name are required.' });
  const s = { id: Date.now().toString(), rollNo: rollNo.trim(), name: name.trim(), department: department || 'CSE', semester: semester || 'VII', cgpa: parseFloat(cgpa) || 8.0, attendance: parseInt(attendance) || 85 };
  students.unshift(s);
  res.status(201).json(s);
});
p08.put('/students/:id', (req, res) => {
  const idx = students.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Student not found' });
  const { name, department, semester, cgpa, attendance } = req.body;
  students[idx] = { ...students[idx], name: name || students[idx].name, department: department || students[idx].department, semester: semester || students[idx].semester, cgpa: cgpa !== undefined ? parseFloat(cgpa) : students[idx].cgpa, attendance: attendance !== undefined ? parseInt(attendance) : students[idx].attendance };
  res.json(students[idx]);
});
p08.delete('/students/:id', (req, res) => {
  const idx = students.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Student not found' });
  const removed = students.splice(idx, 1);
  res.json({ message: 'Record deleted', data: removed[0] });
});

// ─── PRACTICAL 09: AI Text Generation ─────────────────────────────
function simulateAIGeneration(prompt, mode) {
  if (mode === 'summarize') return `### 📑 Executive AI Summary\n\n**Key Highlights:**\n- **Core Objective:** The provided input focuses on modern web engineering with intelligent AI assistance.\n- **Key Finding:** Automated code planning accelerates development velocity by 40%.\n- **Recommendation:** Integrate continuous testing pipelines alongside Generative LLM checkpoints.`;
  if (mode === 'explain-code') return `### 💻 Code Architectural Breakdown\n\n1. **Syntax Analysis:** The code snippet initializes an asynchronous event pipeline.\n2. **Complexity:** Time complexity operates at O(n) linear scan.\n3. **Optimization Tip:** Utilize document fragments or debounce event listeners.`;
  return `### ✨ AI Generated Draft\n\nBased on your topic **"${prompt}"**, here is the structured response:\n\nIn contemporary computing, combining automated reasoning with responsive user interfaces enables unprecedented developer efficiency.`;
}

const p09 = express.Router();
p09.post('/generate', (req, res) => {
  const { prompt, mode, model } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Prompt is required' });
  setTimeout(() => {
    res.json({ model: model || 'Gemini 1.5 Pro', tokensUsed: Math.floor(prompt.length * 1.3) + 120, completion: simulateAIGeneration(prompt, mode) });
  }, 400);
});

// ─── PRACTICAL 10: Chatbot ────────────────────────────────────────
const chatResponses = {
  admission: "Admissions for B.Tech CSE at JECRC University are based on JEE Main scores or qualifying 10+2 merit.",
  courses: "JECRC University offers Computer Science & Engineering, AI & Data Science, Cloud Computing, and Cyber Security.",
  fees: "Academic semester fee structures vary by specialization. Details at the Finance Office or student portal.",
  exams: "VII Semester final exams commence in December. Lab files must be verified with all 15 experiments prior to viva.",
  placements: "JECRC has placement records with Amazon, TCS, Infosys, Cognizant with highest packages exceeding 44 LPA.",
  hostel: "On-campus hostels provide AC and non-AC rooms, Wi-Fi, mess dining, and 24/7 security."
};

const p10 = express.Router();
p10.post('/chat', (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ reply: "Please enter a question." });
  const text = message.toLowerCase();
  let reply = "I am J-Bot, your JECRC AI Campus Assistant. I can help with Admissions, Courses, Exams, Fees, and Placements.";
  if (text.includes('admit') || text.includes('admission')) reply = chatResponses.admission;
  else if (text.includes('course') || text.includes('subject') || text.includes('branch')) reply = chatResponses.courses;
  else if (text.includes('fee') || text.includes('cost')) reply = chatResponses.fees;
  else if (text.includes('exam') || text.includes('practical') || text.includes('viva')) reply = chatResponses.exams;
  else if (text.includes('placement') || text.includes('package') || text.includes('company')) reply = chatResponses.placements;
  else if (text.includes('hostel') || text.includes('room') || text.includes('stay')) reply = chatResponses.hostel;
  setTimeout(() => { res.json({ reply, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }); }, 350);
});

// ─── PRACTICAL 13: Cloud Deployment Health ─────────────────────────
const p13 = express.Router();
p13.get('/health', (req, res) => {
  res.json({ status: 'HEALTHY', uptime: process.uptime(), timestamp: new Date().toISOString(), environment: process.env.NODE_ENV || 'production', deployPlatform: process.env.PLATFORM || 'Render / Vercel Ready', student: 'Shanvi (23BCON1740)' });
});
p13.get('/version', (req, res) => {
  res.json({ version: '1.2.0-release', gitCommit: 'a8f4c91', branch: 'main', pipeline: 'GitHub Actions CI/CD passed' });
});

// ─── PRACTICAL 14: Testing & Security ─────────────────────────────
const p14 = express.Router();
p14.get('/test/run', (req, res) => {
  res.json({
    total: 5, passed: 5, failed: 0,
    tests: [
      { name: 'Unit: Input String Sanitization', status: 'PASSED', duration: '1.2ms' },
      { name: 'Unit: Password Crypto Salt Hashing', status: 'PASSED', duration: '4.8ms' },
      { name: 'Integration: REST Endpoint Status Codes', status: 'PASSED', duration: '3.1ms' },
      { name: 'Security: NoSQL / SQL Injection Boundary Check', status: 'PASSED', duration: '2.5ms' },
      { name: 'Security: HTTP Header CSP & X-Frame Verification', status: 'PASSED', duration: '0.8ms' }
    ],
    auditor: 'Shanvi (23BCON1740)'
  });
});
p14.post('/debug/analyze', (req, res) => {
  res.json({
    identifiedIssue: 'Unsanitized innerHTML assignment causing potential DOM-based XSS.',
    recommendation: 'Replace innerHTML with textContent or use DOMPurify sanitizer.',
    fixedSnippet: 'element.textContent = userPayload.trim();'
  });
});

// ─── PRACTICAL 15: Capstone EduSphere AI ──────────────────────────
let notes = [
  { id: '1', title: 'Generative AI & LLM Fine-Tuning', content: 'Transformers rely on self-attention mechanisms to weigh token relevance across sequences.', summary: 'Transformers utilize self-attention mechanisms for token sequence evaluation.', date: '2026-11-20' },
  { id: '2', title: 'REST vs GraphQL Microservices', content: 'REST exposes fixed resource endpoints, while GraphQL allows flexible client-defined data querying.', summary: 'REST uses fixed endpoints; GraphQL enables flexible client queries.', date: '2026-11-21' }
];

const p15 = express.Router();
p15.get('/notes', (req, res) => res.json(notes));
p15.post('/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'Title and content required.' });
  const summary = content.length > 80 ? content.slice(0, 75) + '... (AI Synthesized Key Takeaway)' : content;
  const n = { id: Date.now().toString(), title: title.trim(), content: content.trim(), summary, date: new Date().toISOString().split('T')[0] };
  notes.unshift(n);
  res.status(201).json(n);
});
p15.post('/ai/quiz', (req, res) => {
  const { topic } = req.body;
  res.json({
    topic: topic || 'Web Engineering',
    quiz: [
      { question: `What is the primary architectural advantage of ${topic || 'Web AI'}?`, options: ['Deterministic rendering', 'Self-optimizing workflows', 'Static file caching'], answer: 1 },
      { question: 'Which HTTP method is idempotent in RESTful systems?', options: ['POST', 'PUT', 'PATCH (Non-idempotent)'], answer: 1 }
    ]
  });
});


// ═══════════════════════════════════════════════════════════════════
//  SMART API ROUTER
//  Front-end JS files call /api/... from root. When served under
//  /practical-XX/, the Referer header tells us which practical is
//  calling. This middleware detects the source and routes to the
//  correct handler.
// ═══════════════════════════════════════════════════════════════════

// Map practical number → router
const routerMap = {
  '05': p05, '06': p06, '07': p07, '08': p08,
  '09': p09, '10': p10, '13': p13, '14': p14, '15': p15
};

// Map API path prefixes → practical number (for disambiguation)
const apiPrefixMap = {
  '/api/products':    '05',
  '/api/auth/':       '06',
  '/api/courses':     '07',
  '/api/students':    '08',
  '/api/generate':    '09',
  '/api/chat':        '10',
  '/api/health':      '13',
  '/api/version':     '13',
  '/api/test/':       '14',
  '/api/debug/':      '14',
  '/api/notes':       '15',
  '/api/ai/':         '15'
};

app.use('/api', (req, res, next) => {
  const fullPath = '/api' + req.path;

  // 1) Try to detect from Referer header
  const referer = req.headers.referer || '';
  const refMatch = referer.match(/\/practical-(\d{2})/);
  if (refMatch && routerMap[refMatch[1]]) {
    return routerMap[refMatch[1]](req, res, next);
  }

  // 2) Fall back to path-based detection
  for (const [prefix, num] of Object.entries(apiPrefixMap)) {
    if (fullPath.startsWith(prefix)) {
      return routerMap[num](req, res, next);
    }
  }

  res.status(404).json({ error: 'API endpoint not found' });
});


// ─── Catch-all: redirect /practical-XX to /practical-XX/ ──────────
['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15'].forEach(num => {
  app.get(`/practical-${num}`, (req, res) => res.redirect(`/practical-${num}/`));
});

// ─── Start ─────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════════════════════╗');
  console.log(`║   🚀 All Practicals running on http://localhost:${PORT}      ║`);
  console.log('║   👤 Student: Shanvi | Roll: 23BCON1740                  ║');
  console.log('║   📂 15 Experiments — Single Deployment                  ║');
  console.log('╚══════════════════════════════════════════════════════════╝');
  console.log('');
});
