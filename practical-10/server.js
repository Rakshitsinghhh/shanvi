const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3010;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// College Knowledge Base & Intent Classifier
const responses = {
  admission: "Admissions for B.Tech CSE (VII Semester) at JECRC University are based on JEE Main scores or qualifying 10+2 merit. You can apply through our admissions portal.",
  courses: "JECRC University offers degree programs in Computer Science & Engineering, Artificial Intelligence & Data Science, Cloud Computing, and Cyber Security.",
  fees: "Academic semester fee structures vary by specialization. Details can be retrieved at the Finance Office or via the student portal fee bifurcation.",
  exams: "VII Semester final practical and theory examinations commence in December. Lab files must be verified with all 15 experiments prior to viva.",
  placements: "JECRC University has consistent placement records with top recruiters including Amazon, TCS, Infosys, and Cognizant with highest packages exceeding 44 LPA.",
  hostel: "On-campus hostels provide air-conditioned and non-AC rooms, Wi-Fi connectivity, mess dining, and 24/7 security."
};

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ reply: "Please enter a question." });

  const text = message.toLowerCase();
  let reply = "I am J-Bot, your JECRC AI Campus Assistant. I can help with Admissions, Courses, Exam schedules, Fee queries, and Campus Placements.";

  if (text.includes('admit') || text.includes('admission')) reply = responses.admission;
  else if (text.includes('course') || text.includes('subject') || text.includes('branch')) reply = responses.courses;
  else if (text.includes('fee') || text.includes('cost')) reply = responses.fees;
  else if (text.includes('exam') || text.includes('practical') || text.includes('viva')) reply = responses.exams;
  else if (text.includes('placement') || text.includes('package') || text.includes('company')) reply = responses.placements;
  else if (text.includes('hostel') || text.includes('room') || text.includes('stay')) reply = responses.hostel;

  setTimeout(() => {
    res.json({ reply, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
  }, 350);
});

// Vercel service rewrites preserve the public request path.
// The same app also accepts unprefixed paths for standalone local runs.
const service = express();
service.disable('x-powered-by');
app.disable('x-powered-by');
service.use('/practical-10', app);
service.use(app);
module.exports = service;

if (require.main === module) {
  service.listen(PORT, () => {
    console.log(`Practical 10: AI Chatbot running on http://localhost:${PORT}`);
  });
}
