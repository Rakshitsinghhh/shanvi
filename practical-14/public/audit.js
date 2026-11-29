document.getElementById('runTestsBtn').addEventListener('click', async () => {
  const list = document.getElementById('testList');
  list.innerHTML = '<p class="placeholder-text"><i class="fas fa-spinner fa-spin"></i> Running assertion pipeline...</p>';

  const res = await fetch('/api/test/run');
  const data = await res.json();

  list.innerHTML = '';
  data.tests.forEach(t => {
    const div = document.createElement('div');
    div.className = 'test-row';
    div.innerHTML = `
      <span><i class="fas fa-check-circle" style="color:#10b981; margin-right:6px;"></i> ${t.name}</span>
      <div>
        <span class="badge pass">${t.status}</span>
        <small style="color:#94a3b8; margin-left:8px;">${t.duration}</small>
      </div>
    `;
    list.appendChild(div);
  });
});

document.getElementById('debugBtn').addEventListener('click', async () => {
  const code = document.getElementById('debugInput').value;
  const out = document.getElementById('debugOutput');
  out.style.display = 'block';
  out.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing code vulnerability...';

  const res = await fetch('/api/debug/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code })
  });
  const data = await res.json();

  out.innerHTML = `
    <h4 style="color:#ef4444;"><i class="fas fa-exclamation-triangle"></i> Vulnerability Detected</h4>
    <p style="margin: 0.5rem 0;">${data.identifiedIssue}</p>
    <h4 style="color:#10b981; margin-top:0.8rem;"><i class="fas fa-check"></i> Recommended Fix</h4>
    <p>${data.recommendation}</p>
    <div style="background:#111; padding:0.6rem; border-radius:4px; margin-top:0.6rem; font-family:monospace; color:#38bdf8;">
      ${data.fixedSnippet}
    </div>
  `;
});
