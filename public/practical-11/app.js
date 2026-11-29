let selectedFormat = 'blog';

// Format Selector
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    selectedFormat = chip.dataset.format;
  });
});

const generateBtn = document.getElementById('generateBtn');
const topicInput = document.getElementById('topic');
const toneSelect = document.getElementById('tone');
const lengthSelect = document.getElementById('length');
const outputContent = document.getElementById('outputContent');
const wordCountBadge = document.getElementById('wordCountBadge');
const copyBtn = document.getElementById('copyBtn');

generateBtn.addEventListener('click', () => {
  const topic = topicInput.value.trim() || 'Accelerating Web Development with Generative AI';
  topicInput.value = topic;

  generateBtn.disabled = true;
  generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Synthesizing AI Content...';

  setTimeout(() => {
    let result = '';
    const tone = toneSelect.value;

    if (selectedFormat === 'blog') {
      result = `<h2>${topic}</h2>
<p><strong>Published on:</strong> ${new Date().toLocaleDateString()} | <strong>Author:</strong> Shanvi</p>
<hr style="border-color: #334155; margin: 1rem 0;">
<h3>1. Introduction & Modern Context</h3>
<p>In the contemporary digital landscape, the intersection of engineering discipline and artificial intelligence is reshaping software delivery. When approaching <em>${topic}</em>, development teams are finding that automated code generation combined with rigorous architectural scaffolding leads to superior developer velocity.</p>
<h3>2. Core Architectural Pillars</h3>
<p>Adopting an AI-assisted paradigm does not replace solid software engineering fundamentals. Rather, it elevates developers to orchestrate higher-level business requirements, leaving boilerplate CRUD operations, schema migrations, and responsive layout styling to fine-tuned foundation models.</p>
<h3>3. Looking Forward</h3>
<p>As web platforms continue to integrate local model inference and serverless deployment workflows, mastery over prompt engineering and deterministic APIs will remain the decisive advantage for modern engineers.</p>`;
    } else if (selectedFormat === 'email') {
      result = `<p><strong>Subject:</strong> Proposal: Next-Gen Implementation of ${topic}</p>
<p>Dear Engineering Leadership,</p>
<p>I hope this email finds you well.</p>
<p>I am writing to share a brief strategic update regarding our initiatives around <strong>${topic}</strong>. Based on our latest benchmarking and prototype testing, adopting an automated generative pipeline will streamline our delivery timeline by approximately 35%.</p>
<p>Key immediate milestones include:</p>
<ul>
  <li>Deployment of responsive UI layouts verified across all viewport breakpoints.</li>
  <li>Hardening of our RESTful endpoints with automated input sanitization and rate limiting.</li>
  <li>Implementation of AI-assisted telemetry dashboards.</li>
</ul>
<p>I would welcome the opportunity to review the prototype demonstration with the team this Thursday at your convenience.</p>
<p>Warm regards,<br><strong>Shanvi</strong><br>B.Tech CSE | Roll No: 23BCON1740<br>JECRC University</p>`;
    } else if (selectedFormat === 'linkedin') {
      result = `<p>🚀 Exciting developments in the world of <strong>${topic}</strong>!</p>
<p>As engineers, we frequently debate the balance between rapid prototyping and long-term architectural stability. Over the past few weeks, I've been experimenting with building full-stack web applications accelerated by modern Generative AI models.</p>
<p>💡 <strong>3 Key Takeaways:</strong><br>
1️⃣ AI is an accelerator, not an architect: Clear system prompts and domain constraints make or break your code generation.<br>
2️⃣ Deterministic backend logic remains king: Strong schema validation in Express/MongoDB ensures reliability.<br>
3️⃣ Responsive UI design is non-negotiable: Mobile-first utility styling gives the best cross-device user experience.</p>
<p>What has been your experience leveraging AI in your daily tech stack? Let's discuss in the comments below! 👇</p>
<p>#WebDevelopment #GenerativeAI #Engineering #JECRC #StudentDevelopers #FullStack</p>`;
    } else {
      result = `<p>🧵 <strong>THREAD: Why ${topic} is transforming software engineering in 2026. (1/4)</strong></p>
<br>
<p>1/4 The traditional approach of handwriting every line of boilerplate HTML, CSS, and Express routes is evolving. With Generative AI, we build at the speed of thought. ⚡</p>
<br>
<p>2/4 But speed without structure leads to technical debt. The secret is combining strict TypeScript/Node schemas with LLM-assisted drafting. 🏗️</p>
<br>
<p>3/4 In our latest benchmark across 15 practical full-stack projects, AI tooling reduced initial turnaround from days to hours while passing all unit test suites. 📈</p>
<br>
<p>4/4 The future belongs to engineers who can bridge high-level system prompts with production deployment. What are your thoughts? Retweet to share! 🔁</p>`;
    }

    outputContent.innerHTML = result;
    updateWordCount();
    generateBtn.disabled = false;
    generateBtn.innerHTML = '<i class="fas fa-sparkles"></i> Generate AI Content';
  }, 400);
});

function updateWordCount() {
  const text = outputContent.innerText || '';
  const words = text.trim().split(/\s+/).filter(w => w.length > 0).length;
  wordCountBadge.textContent = `${words} words`;
}

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(outputContent.innerText).then(() => {
    copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    setTimeout(() => { copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy'; }, 2000);
  });
});
