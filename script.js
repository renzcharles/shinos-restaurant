let dineType = '';
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
  const table = new URLSearchParams(window.location.search).get('table') || '?';
  document.getElementById('tableLabel').textContent = table;

  document.querySelectorAll('.tab-button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  document.getElementById('dineInBtn').addEventListener('click', () => toggleDine('Dine In'));
  document.getElementById('takeOutBtn').addEventListener('click', () => toggleDine('Take Out'));
  document.getElementById('viewCartBtn').addEventListener('click', openCart);
  document.getElementById('backToMenuBtn').addEventListener('click', closeCart);
  document.getElementById('confirmBtn').addEventListener('click', confirmOrder);
  document.getElementById('closeConfirmBtn').addEventListener('click', closeConfirm);
  // Removed the old doneBtn listener
});

function toggleDine(type) {
  dineType = type;
  document.getElementById('dineInBtn').classList.toggle('active', type === 'Dine In');
  document.getElementById('takeOutBtn').classList.toggle('active', type === 'Take Out');
}

function addToCart(name, price) {
  const item = cart.find(i => i.name === name);
  if (item) item.qty++;
  else cart.push({ name, price, qty: 1 });
  updateTotal();
}

function updateTotal() {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById('totalLabel').textContent = total;
}

function openCart() {
  const list = document.getElementById('cartList');
  list.innerHTML = '';
  cart.forEach((item, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name} - ₱${item.price} × ${item.qty}
      <button onclick="changeQty(${i},1)">+</button>
      <button onclick="changeQty(${i},-1)">-</button>
      <button onclick="removeItem(${i})">❌</button>
    `;
    list.appendChild(li);
  });
  document.getElementById('cartTotal').textContent = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById('cartOverlay').classList.remove('hidden');
}

function closeCart() {
  document.getElementById('cartOverlay').classList.add('hidden');
}

function changeQty(i, val) {
  cart[i].qty += val;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  openCart();
  updateTotal();
}

function removeItem(i) {
  cart.splice(i, 1);
  openCart();
  updateTotal();
}

function confirmOrder() {
  document.getElementById('cartOverlay').classList.add('hidden');
  document.getElementById('confirmOverlay').classList.remove('hidden');

  // Automatically confirm after short delay
  setTimeout(() => {
    alert('Order confirmed! Returning to start...');
    resetApp();
  }, 1500);
}

function closeConfirm() {
  document.getElementById('confirmOverlay').classList.add('hidden');
  openCart();
}

function resetApp() {
  cart = [];
  dineType = '';
  document.getElementById('totalLabel').textContent = '0';
  document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
  closeCart();
  closeConfirm();

  // Automatically redirect to title screen
  window.location.href = 'title.html';
}
