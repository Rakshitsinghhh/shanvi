const form = document.getElementById('chatForm');
const input = document.getElementById('userInput');
const messagesBox = document.getElementById('messagesBox');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  askQuestion(text);
  input.value = '';
});

window.askQuestion = async function(text) {
  appendMessage(text, 'user');

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });
    const data = await res.json();
    appendMessage(data.reply, 'bot');
  } catch (err) {
    appendMessage('Sorry, connection error.', 'bot');
  }
};

function appendMessage(text, sender) {
  const div = document.createElement('div');
  div.className = `message ${sender}`;
  div.innerHTML = `<div class="bubble">${text}</div>`;
  messagesBox.appendChild(div);
  messagesBox.scrollTop = messagesBox.scrollHeight;
}
