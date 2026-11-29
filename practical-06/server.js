const express = require('express');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3006;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Hash helper using built-in crypto (PBKDF2/SHA256)
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// In-memory User Database with pre-seeded demo users
const users = [
  {
    id: '1',
    name: 'Shanvi',
    email: 'shanvi@jecrc.edu.in',
    rollNo: '23BCON1740',
    passwordHash: hashPassword('password123'),
    role: 'Student'
  },
  {
    id: '2',
    name: 'Dr. Sharma (Admin)',
    email: 'admin@jecrc.edu.in',
    rollNo: 'FAC-01',
    passwordHash: hashPassword('admin123'),
    role: 'Administrator'
  }
];

// Active JWT-simulated sessions
const activeTokens = new Map();

// Helper to generate auth token
function generateToken(user) {
  const token = crypto.randomBytes(24).toString('hex');
  activeTokens.set(token, {
    userId: user.id,
    name: user.name,
    email: user.email,
    rollNo: user.rollNo,
    role: user.role,
    issuedAt: new Date().toISOString()
  });
  return token;
}

// REGISTER ENDPOINT
app.post('/api/auth/register', (req, res) => {
  const { name, email, rollNo, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: 'User with this email already exists.' });
  }

  const newUser = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    rollNo: rollNo ? rollNo.trim() : 'N/A',
    passwordHash: hashPassword(password),
    role: role || 'Student'
  };

  users.push(newUser);
  const token = generateToken(newUser);
  res.status(201).json({
    message: 'Registration successful',
    token: token,
    user: { name: newUser.name, email: newUser.email, rollNo: newUser.rollNo, role: newUser.role }
  });
});

// LOGIN ENDPOINT
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Please provide email and password.' });
  }

  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ error: 'Invalid email or password credentials.' });
  }

  const token = generateToken(user);
  res.json({
    message: 'Authentication successful',
    token: token,
    user: { name: user.name, email: user.email, rollNo: user.rollNo, role: user.role }
  });
});

// PROTECTED PROFILE ENDPOINT (Authorization Header required)
app.get('/api/auth/profile', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied: No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  const session = activeTokens.get(token);
  if (!session) {
    return res.status(403).json({ error: 'Invalid or expired session token.' });
  }

  res.json({
    message: 'Authorized access to protected data',
    user: session
  });
});

// Retain the logout endpoint previously implemented in the root server.
app.post('/api/auth/logout', (req, res) => {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) activeTokens.delete(auth.slice(7));
  res.json({ message: 'Logged out successfully.' });
});

// Vercel service rewrites preserve the public request path.
// The same app also accepts unprefixed paths for standalone local runs.
const service = express();
service.disable('x-powered-by');
app.disable('x-powered-by');
service.use('/practical-06', app);
service.use(app);
module.exports = service;

if (require.main === module) {
  service.listen(PORT, () => {
    console.log(`Practical 06: Auth Server running on http://localhost:${PORT}`);
    console.log(`Demo Student Login: shanvi@jecrc.edu.in | password123`);
    console.log(`Demo Admin Login: admin@jecrc.edu.in | admin123`);
  });
}
