const form = document.getElementById('productForm');
const formTitle = document.getElementById('formTitle');
const cancelBtn = document.getElementById('cancelBtn');
const saveBtn = document.getElementById('saveBtn');
const tableBody = document.getElementById('productTableBody');
const searchInput = document.getElementById('search');

const idInput = document.getElementById('productId');
const nameInput = document.getElementById('name');
const categoryInput = document.getElementById('category');
const priceInput = document.getElementById('price');
const stockInput = document.getElementById('stock');

let isEditing = false;

// Fetch and display products
async function loadProducts(query = '') {
  try {
    const res = await fetch(`/api/products${query ? '?search=' + encodeURIComponent(query) : ''}`);
    const products = await res.json();
    renderTable(products);
  } catch (err) {
    console.error('Failed to load products', err);
  }
}

function renderTable(products) {
  tableBody.innerHTML = '';
  if (products.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#94a3b8;">No products found</td></tr>';
    return;
  }

  products.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${p.id}</td>
      <td><strong>${p.name}</strong></td>
      <td><span class="badge">${p.category}</span></td>
      <td>$${p.price.toFixed(2)}</td>
      <td>${p.stock} units</td>
      <td>
        <button class="action-btn edit-btn" onclick="startEdit('${p.id}', '${escapeAttr(p.name)}', '${escapeAttr(p.category)}', ${p.price}, ${p.stock})">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="action-btn del-btn" onclick="deleteProduct('${p.id}')">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

function escapeAttr(str) {
  return str.replace(/'/g, "\\'");
}

// Form Submission (Create / Update)
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: nameInput.value.trim(),
    category: categoryInput.value.trim(),
    price: priceInput.value,
    stock: stockInput.value
  };

  if (isEditing) {
    const id = idInput.value;
    await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    resetForm();
  } else {
    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    form.reset();
  }
  loadProducts(searchInput.value);
});

window.startEdit = function(id, name, category, price, stock) {
  isEditing = true;
  idInput.value = id;
  nameInput.value = name;
  categoryInput.value = category;
  priceInput.value = price;
  stockInput.value = stock;

  formTitle.innerHTML = '<i class="fas fa-edit"></i> Edit Product';
  saveBtn.innerHTML = '<i class="fas fa-check"></i> Update Product';
  cancelBtn.style.display = 'inline-block';
  nameInput.focus();
};

cancelBtn.addEventListener('click', resetForm);

function resetForm() {
  isEditing = false;
  idInput.value = '';
  form.reset();
  formTitle.innerHTML = '<i class="fas fa-plus-circle"></i> Add New Product';
  saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Product';
  cancelBtn.style.display = 'none';
}

window.deleteProduct = async function(id) {
  if (confirm('Are you sure you want to delete this product?')) {
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    loadProducts(searchInput.value);
  }
};

searchInput.addEventListener('input', () => {
  loadProducts(searchInput.value);
});

// Load on start
loadProducts();
