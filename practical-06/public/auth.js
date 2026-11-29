let authToken = localStorage.getItem('authToken');

// Switch Tabs
const tabLogin = document.getElementById('tabLoginBtn');
const tabRegister = document.getElementById('tabRegisterBtn');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const alertBox = document.getElementById('alertBox');

tabLogin.addEventListener('click', () => {
  tabLogin.classList.add('active');
  tabRegister.classList.remove('active');
  loginForm.style.display = 'block';
  registerForm.style.display = 'none';
  hideAlert();
});

tabRegister.addEventListener('click', () => {
  tabRegister.classList.add('active');
  tabLogin.classList.remove('active');
  loginForm.style.display = 'none';
  registerForm.style.display = 'block';
  hideAlert();
});

function showAlert(msg, isSuccess = false) {
  alertBox.style.display = 'block';
  alertBox.className = `alert-box ${isSuccess ? 'alert-success' : 'alert-error'}`;
  alertBox.textContent = msg;
}

function hideAlert() { alertBox.style.display = 'none'; }

// LOGIN
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) {
      authToken = data.token;
      localStorage.setItem('authToken', authToken);
      showDashboard(data.user);
    } else {
      showAlert(data.error || 'Authentication failed');
    }
  } catch (err) {
    showAlert('Server connection error');
  }
});

// REGISTER
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('regName').value,
    rollNo: document.getElementById('regRoll').value,
    email: document.getElementById('regEmail').value,
    role: document.getElementById('regRole').value,
    password: document.getElementById('regPassword').value
  };

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok) {
      authToken = data.token;
      localStorage.setItem('authToken', authToken);
      showDashboard(data.user);
    } else {
      showAlert(data.error || 'Registration failed');
    }
  } catch (err) {
    showAlert('Server connection error');
  }
});

function showDashboard(user) {
  document.getElementById('authSection').style.display = 'none';
  document.getElementById('dashboardSection').style.display = 'block';

  document.getElementById('profileName').textContent = user.name;
  document.getElementById('profileRoll').textContent = `Roll: ${user.rollNo}`;
  document.getElementById('profileRole').textContent = user.role;
  document.getElementById('profileEmail').textContent = user.email;
  document.getElementById('tokenDisplay').value = authToken;
}

// LOGOUT
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('authToken');
  authToken = null;
  document.getElementById('authSection').style.display = 'block';
  document.getElementById('dashboardSection').style.display = 'none';
  loginForm.reset();
  registerForm.reset();
  hideAlert();
});

// Re-verify Protected Route
document.getElementById('verifyProfileBtn').addEventListener('click', async () => {
  const out = document.getElementById('apiResponse');
  try {
    const res = await fetch('/api/auth/profile', {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    const data = await res.json();
    out.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    out.textContent = 'Verification error';
  }
});

// Auto check existing token
if (authToken) {
  fetch('/api/auth/profile', { headers: { 'Authorization': `Bearer ${authToken}` } })
    .then(r => r.json())
    .then(d => {
      if (d.user) showDashboard(d.user);
    });
}
