// Navigation
const tabNotesBtn = document.getElementById('tabNotesBtn');
const tabQuizBtn = document.getElementById('tabQuizBtn');
const tabProfileBtn = document.getElementById('tabProfileBtn');

const notesSection = document.getElementById('notesSection');
const quizSection = document.getElementById('quizSection');
const profileSection = document.getElementById('profileSection');

function switchTab(btn, section) {
  [tabNotesBtn, tabQuizBtn, tabProfileBtn].forEach(b => b.classList.remove('active'));
  [notesSection, quizSection, profileSection].forEach(s => s.style.display = 'none');
  btn.classList.add('active');
  section.style.display = 'block';
}

tabNotesBtn.addEventListener('click', () => switchTab(tabNotesBtn, notesSection));
tabQuizBtn.addEventListener('click', () => switchTab(tabQuizBtn, quizSection));
tabProfileBtn.addEventListener('click', () => switchTab(tabProfileBtn, profileSection));

// Notes Operations
const noteForm = document.getElementById('noteForm');
const notesList = document.getElementById('notesList');

async function loadNotes() {
  const res = await fetch('/api/notes');
  const data = await res.json();
  notesList.innerHTML = '';
  data.forEach(n => {
    const div = document.createElement('div');
    div.className = 'note-item';
    div.innerHTML = `
      <h4>${n.title}</h4>
      <p>${n.content}</p>
      <div class="summary-box">
        <strong><i class="fas fa-sparkles"></i> AI Summary:</strong> ${n.summary}
      </div>
    `;
    notesList.appendChild(div);
  });
}

noteForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('noteTitle').value;
  const content = document.getElementById('noteContent').value;

  await fetch('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });

  noteForm.reset();
  loadNotes();
});

// Quiz Generator
const genQuizBtn = document.getElementById('genQuizBtn');
const quizTopic = document.getElementById('quizTopic');
const quizContainer = document.getElementById('quizContainer');

genQuizBtn.addEventListener('click', async () => {
  const topic = quizTopic.value.trim() || 'Full Stack Web Development & AI';
  quizTopic.value = topic;

  const res = await fetch('/api/ai/quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic })
  });
  const data = await res.json();

  quizContainer.innerHTML = '';
  data.quiz.forEach((q, idx) => {
    const div = document.createElement('div');
    div.className = 'quiz-item';
    div.innerHTML = `
      <h4>Q${idx + 1}. ${q.question}</h4>
      ${q.options.map((opt, oIdx) => `
        <label class="quiz-option">
          <input type="radio" name="q_${idx}" value="${oIdx}"> ${opt}
        </label>
      `).join('')}
    `;
    quizContainer.appendChild(div);
  });
});

loadNotes();
