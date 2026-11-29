const tbody = document.getElementById('studentTbody');
const form = document.getElementById('studentForm');
const searchInput = document.getElementById('searchInput');
const deptFilter = document.getElementById('deptFilter');

const statTotal = document.getElementById('statTotal');
const statAvgCgpa = document.getElementById('statAvgCgpa');
const statAttendance = document.getElementById('statAttendance');

async function loadStudents() {
  const query = searchInput.value;
  const dept = deptFilter.value;
  const res = await fetch(`/api/students?search=${encodeURIComponent(query)}&dept=${encodeURIComponent(dept)}`);
  const data = await res.json();
  renderTable(data);
  updateStats(data);
}

function renderTable(list) {
  tbody.innerHTML = '';
  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#94a3b8;">No student records found</td></tr>';
    return;
  }

  list.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${s.rollNo}</strong></td>
      <td>${s.name}</td>
      <td>${s.department}</td>
      <td>${s.semester}</td>
      <td><span style="color:#10b981; font-weight:bold;">${s.cgpa.toFixed(1)}</span></td>
      <td>${s.attendance}%</td>
      <td>
        <button class="del-btn" onclick="deleteStudent('${s.id}')"><i class="fas fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function updateStats(list) {
  statTotal.textContent = list.length;
  if (list.length === 0) {
    statAvgCgpa.textContent = '0.0';
    statAttendance.textContent = '0%';
    return;
  }
  const avgC = list.reduce((acc, s) => acc + s.cgpa, 0) / list.length;
  const avgA = list.reduce((acc, s) => acc + s.attendance, 0) / list.length;
  statAvgCgpa.textContent = avgC.toFixed(2);
  statAttendance.textContent = `${Math.round(avgA)}%`;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    rollNo: document.getElementById('rollNo').value,
    name: document.getElementById('name').value,
    department: document.getElementById('department').value,
    semester: document.getElementById('semester').value,
    cgpa: document.getElementById('cgpa').value,
    attendance: document.getElementById('attendance').value
  };

  await fetch('/api/students', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  form.reset();
  loadStudents();
});

window.deleteStudent = async function(id) {
  if (confirm('Delete this student record?')) {
    await fetch(`/api/students/${id}`, { method: 'DELETE' });
    loadStudents();
  }
};

searchInput.addEventListener('input', loadStudents);
deptFilter.addEventListener('change', loadStudents);

loadStudents();
