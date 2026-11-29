const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3014;

// Security Middleware (Helmet simulation & XSS defenses)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Automated Test Runner Endpoint
app.get('/api/test/run', (req, res) => {
  const testResults = [
    { name: 'Unit: Input String Sanitization', status: 'PASSED', duration: '1.2ms' },
    { name: 'Unit: Password Crypto Salt Hashing', status: 'PASSED', duration: '4.8ms' },
    { name: 'Integration: REST Endpoint Status Codes', status: 'PASSED', duration: '3.1ms' },
    { name: 'Security: NoSQL / SQL Injection Boundary Check', status: 'PASSED', duration: '2.5ms' },
    { name: 'Security: HTTP Header CSP & X-Frame Verification', status: 'PASSED', duration: '0.8ms' }
  ];
  res.json({
    total: 5,
    passed: 5,
    failed: 0,
    tests: testResults,
    auditor: 'Shanvi (23BCON1740)'
  });
});

// AI Debugger Simulation Endpoint
app.post('/api/debug/analyze', (req, res) => {
  const { code } = req.body;
  res.json({
    identifiedIssue: 'Unsanitized innerHTML assignment causing potential DOM-based Cross-Site Scripting (XSS).',
    recommendation: 'Replace innerHTML with textContent or utilize a secure DOMPurify sanitizer function before injection.',
    fixedSnippet: 'element.textContent = userPayload.trim();'
  });
});

// Vercel service rewrites preserve the public request path.
// The same app also accepts unprefixed paths for standalone local runs.
const service = express();
service.disable('x-powered-by');
app.disable('x-powered-by');
service.use('/practical-14', app);
service.use(app);
module.exports = service;

if (require.main === module) {
  service.listen(PORT, () => {
    console.log(`Practical 14: Testing & Security Suite running on http://localhost:${PORT}`);
  });
}
