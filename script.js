const STORAGE_KEY = 'tastySpotCafeCart';
const orderBtn = document.getElementById('orderBtn');
const locationModal = document.getElementById('locationModal');
const closeModal = document.getElementById('closeModal');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartDrawer = document.getElementById('cartDrawer');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const addButtons = document.querySelectorAll('.add-btn');

let cart = loadCart();

orderBtn?.addEventListener('click', () => {
  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
});

closeModal?.addEventListener('click', closeModalHandler);
locationModal?.addEventListener('click', (event) => {
  if (event.target === locationModal) {
    closeModalHandler();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModalHandler();
    closeCartDrawer();
  }
});

cartToggle?.addEventListener('click', () => {
  cartDrawer?.classList.add('open');
});

closeCart?.addEventListener('click', closeCartDrawer);

addButtons.forEach((button) => {
  button.addEventListener('click', () => {
    addToCart({
      name: button.dataset.name,
      price: Number(button.dataset.price),
    });
  });
});

checkoutBtn?.addEventListener('click', () => {
  if (!cart.length) {
    return;
  }

  saveCart();
  window.location.href = 'checkout.html';
});

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(item) {
  const existing = cart.find((entry) => entry.name === item.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart();
  renderCart();
  cartDrawer?.classList.add('open');
}

function renderCart() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = itemCount;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-state">Your cart is still empty. Add a treat to begin.</p>';
    cartTotal.textContent = 'PKR 0';
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `PKR ${total}`;

  cartItems.innerHTML = cart
    .map(
      (item, index) => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <div>${item.quantity} × PKR ${item.price}</div>
          </div>
          <button class="cart-remove" data-index="${index}">✕</button>
        </div>
      `
    )
    .join('');

  document.querySelectorAll('.cart-remove').forEach((removeButton) => {
    removeButton.addEventListener('click', () => {
      const index = Number(removeButton.dataset.index);
      cart.splice(index, 1);
      saveCart();
      renderCart();
    });
  });
}

function openModal() {
  locationModal?.classList.add('open');
  locationModal?.setAttribute('aria-hidden', 'false');
}

function closeModalHandler() {
  locationModal?.classList.remove('open');
  locationModal?.setAttribute('aria-hidden', 'true');
}

function closeCartDrawer() {
  cartDrawer?.classList.remove('open');
}

renderCart();
