const generateBtn = document.getElementById('generateBtn');
const promptInput = document.getElementById('promptInput');
const modeSelect = document.getElementById('modeSelect');
const modelSelect = document.getElementById('modelSelect');
const outputBox = document.getElementById('outputBox');
const metaBadge = document.getElementById('metaBadge');

generateBtn.addEventListener('click', async () => {
  const prompt = promptInput.value.trim() || 'Explain the advantages of responsive web design in modern software engineering.';
  promptInput.value = prompt;

  generateBtn.disabled = true;
  generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating with AI...';
  metaBadge.textContent = 'Processing...';

  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt,
        mode: modeSelect.value,
        model: modelSelect.value
      })
    });
    const data = await res.json();
    outputBox.textContent = data.completion.replace(/\\n/g, '\n');
    metaBadge.textContent = `${data.model} (${data.tokensUsed} tokens)`;
  } catch (err) {
    outputBox.textContent = 'Failed to generate content: ' + err.message;
  } finally {
    generateBtn.disabled = false;
    generateBtn.innerHTML = '<i class="fas fa-bolt"></i> Generate Completion';
  }
});
