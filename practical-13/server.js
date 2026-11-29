const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3013;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Deployment Health & Telemetry Endpoints
app.get('/api/health', (req, res) => {
  res.json({
    status: 'HEALTHY',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'production',
    deployPlatform: process.env.PLATFORM || 'Render / Vercel Ready',
    student: 'Shanvi (23BCON1740)'
  });
});

app.get('/api/version', (req, res) => {
  res.json({
    version: '1.2.0-release',
    gitCommit: 'a8f4c91',
    branch: 'main',
    pipeline: 'GitHub Actions CI/CD passed'
  });
});

// Vercel service rewrites preserve the public request path.
// The same app also accepts unprefixed paths for standalone local runs.
const service = express();
service.disable('x-powered-by');
app.disable('x-powered-by');
service.use('/practical-13', app);
service.use(app);
module.exports = service;

if (require.main === module) {
  service.listen(PORT, () => {
    console.log(`Practical 13: Cloud Deployment Server running on http://localhost:${PORT}`);
  });
}
