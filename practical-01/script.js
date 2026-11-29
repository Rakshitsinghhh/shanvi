// Theme Toggle
const themeBtn = document.getElementById('themeToggle');
const html = document.documentElement;

// Check stored theme
const savedTheme = localStorage.getItem('portfolioTheme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeBtn.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('portfolioTheme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  const icon = themeBtn.querySelector('i');
  if (theme === 'light') {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  feedback.className = 'form-feedback success';
  feedback.textContent = `Thank you, ${name}! Your message has been sent successfully. (Demonstration mode)`;
  contactForm.reset();
  setTimeout(() => {
    feedback.style.display = 'none';
  }, 5000);
});
