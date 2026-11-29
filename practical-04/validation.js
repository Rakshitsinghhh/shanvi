// Comprehensive Regex Form Validation
const form = document.getElementById('admissionForm');

const fields = {
  name: {
    input: document.getElementById('fullName'),
    group: document.getElementById('group-name'),
    validate: (val) => /^[a-zA-Z\s]{3,40}$/.test(val)
  },
  roll: {
    input: document.getElementById('rollNo'),
    group: document.getElementById('group-roll'),
    validate: (val) => /^[a-zA-Z0-9]{6,15}$/.test(val)
  },
  email: {
    input: document.getElementById('email'),
    group: document.getElementById('group-email'),
    validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
  },
  phone: {
    input: document.getElementById('phone'),
    group: document.getElementById('group-phone'),
    validate: (val) => /^[0-9]{10}$/.test(val)
  },
  course: {
    input: document.getElementById('courseSelect'),
    group: document.getElementById('group-course'),
    validate: (val) => val.trim() !== ''
  },
  message: {
    input: document.getElementById('message'),
    group: document.getElementById('group-message'),
    validate: (val) => val.trim().length >= 20
  }
};

// Add real-time input event listeners
Object.keys(fields).forEach(key => {
  const f = fields[key];
  f.input.addEventListener('input', () => validateField(key));
  f.input.addEventListener('blur', () => validateField(key));
});

function validateField(key) {
  const f = fields[key];
  const isValid = f.validate(f.input.value.trim());

  if (isValid) {
    f.group.classList.remove('has-error');
    f.group.classList.add('is-valid');
  } else {
    f.group.classList.add('has-error');
    f.group.classList.remove('is-valid');
  }
  return isValid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let formValid = true;

  Object.keys(fields).forEach(key => {
    const valid = validateField(key);
    if (!valid) formValid = false;
  });

  const successModal = document.getElementById('successModal');
  if (formValid) {
    successModal.style.display = 'block';
    setTimeout(() => {
      form.reset();
      Object.keys(fields).forEach(key => {
        fields[key].group.classList.remove('is-valid');
      });
    }, 4000);
  } else {
    successModal.style.display = 'none';
  }
});
