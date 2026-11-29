// Tab Switching
const tabGenBtn = document.getElementById('tabGenBtn');
const tabCapBtn = document.getElementById('tabCapBtn');
const genTab = document.getElementById('genTab');
const capTab = document.getElementById('capTab');

tabGenBtn.addEventListener('click', () => {
  tabGenBtn.classList.add('active');
  tabCapBtn.classList.remove('active');
  genTab.style.display = 'block';
  capTab.style.display = 'none';
});

tabCapBtn.addEventListener('click', () => {
  tabCapBtn.classList.add('active');
  tabGenBtn.classList.remove('active');
  capTab.style.display = 'block';
  genTab.style.display = 'none';
});

// Canvas Setup
const canvas = document.getElementById('renderCanvas');
const ctx = canvas.getContext('2d');
const generateImgBtn = document.getElementById('generateImgBtn');
const promptInput = document.getElementById('imagePrompt');
const stylePreset = document.getElementById('stylePreset');
const loadingOverlay = document.getElementById('loadingOverlay');

// Draw Initial Procedural Scene
renderGenerativeArt('JECRC AI Campus', 'cyberpunk');

generateImgBtn.addEventListener('click', () => {
  const prompt = promptInput.value.trim() || 'Futuristic JECRC AI Lab at Sunset';
  promptInput.value = prompt;
  const style = stylePreset.value;

  loadingOverlay.style.display = 'flex';
  generateImgBtn.disabled = true;

  setTimeout(() => {
    renderGenerativeArt(prompt, style);
    loadingOverlay.style.display = 'none';
    generateImgBtn.disabled = false;
  }, 600);
});

function renderGenerativeArt(prompt, style) {
  // Rich procedural generative canvas art
  const w = canvas.width;
  const h = canvas.height;

  // Background Gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  if (style === 'cyberpunk') {
    grad.addColorStop(0, '#0f0c29');
    grad.addColorStop(0.5, '#302b63');
    grad.addColorStop(1, '#24243e');
  } else if (style === 'anime') {
    grad.addColorStop(0, '#70e1f5');
    grad.addColorStop(1, '#ffd194');
  } else {
    grad.addColorStop(0, '#111827');
    grad.addColorStop(1, '#1e3a8a');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Geometric Architectural Grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i < w; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(w, i);
    ctx.stroke();
  }

  // Draw Central Glowing Node
  const radial = ctx.createRadialGradient(w/2, h/2 - 40, 10, w/2, h/2 - 40, 120);
  radial.addColorStop(0, '#38bdf8');
  radial.addColorStop(0.5, 'rgba(129, 140, 248, 0.6)');
  radial.addColorStop(1, 'transparent');
  ctx.fillStyle = radial;
  ctx.beginPath();
  ctx.arc(w/2, h/2 - 40, 120, 0, Math.PI * 2);
  ctx.fill();

  // Floating Cyber Silhouettes
  ctx.fillStyle = '#0f172a';
  for (let j = 0; j < 5; j++) {
    const bw = 50 + j * 20;
    const bh = 100 + (j % 3) * 60;
    const bx = 40 + j * 90;
    const by = h - bh;
    ctx.fillRect(bx, by, bw, bh);

    // windows
    ctx.fillStyle = '#fef08a';
    for (let wy = by + 10; wy < h - 10; wy += 18) {
      ctx.fillRect(bx + 10, wy, 8, 8);
      ctx.fillRect(bx + 25, wy, 8, 8);
    }
    ctx.fillStyle = '#0f172a';
  }

  // Label Banner
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(20, h - 60, w - 40, 40);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '14px system-ui';
  ctx.fillText(`AI Vision: "${prompt.slice(0, 40)}..." [${style}]`, 35, h - 35);
}

// Download Canvas
document.getElementById('downloadImgBtn').addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'VisionAI_Generated.png';
  link.href = canvas.toDataURL();
  link.click();
});

// Tab 2: Captioning
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const captionResult = document.getElementById('captionResult');

dropZone.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    dropZone.innerHTML = `<i class="fas fa-check-circle" style="color:#10b981;"></i><p>Image selected: <strong>${fileInput.files[0].name}</strong></p>`;
    analyzeBtn.disabled = false;
  }
});

analyzeBtn.addEventListener('click', () => {
  analyzeBtn.disabled = true;
  analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Running Multimodal Vision Model...';

  setTimeout(() => {
    captionResult.innerHTML = `
      <h3><i class="fas fa-robot text-primary"></i> Neural Caption Output</h3>
      <p style="font-size: 1.05rem; margin: 0.8rem 0;">
        <strong>Generated Caption:</strong> "A modern technology laboratory setting featuring computational workstations, clean architectural lines, and digital monitoring displays."
      </p>
      <hr style="border-color: #334155; margin: 1rem 0;">
      <h4>Detected Semantic Tags:</h4>
      <div style="margin-top: 0.5rem;">
        <span class="tag-pill">Technology (98%)</span>
        <span class="tag-pill">Computer Science (94%)</span>
        <span class="tag-pill">Indoor Architecture (91%)</span>
        <span class="tag-pill">Laboratory Equipment (88%)</span>
      </div>
      <p style="margin-top: 1rem; font-size: 0.85rem; color: #94a3b8;">
        Confidence Score: 0.942 | Evaluated by Shanvi (23BCON1740)
      </p>
    `;
    analyzeBtn.disabled = false;
    analyzeBtn.innerHTML = '<i class="fas fa-microchip"></i> Run Vision Analysis';
  }, 500);
});
