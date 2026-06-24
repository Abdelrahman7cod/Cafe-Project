const products = [
  {
    id: 'tea',
    name: 'Tea',
    image: 'image/tea-cup.png',
    alt: 'Steaming cup of tea',
    description: 'Delicate leaves brewed to perfection for a calming sip.'
  },
  {
    id: 'coffee',
    name: 'Coffee',
    image: 'image/coffee-cup.png',
    alt: 'Freshly brewed coffee',
    description: 'Rich and aromatic roast with a smooth finish.'
  },
  {
    id: 'espresso',
    name: 'Espresso',
    image: 'image/coffee-cup.png',
    alt: 'Bold espresso shot',
    description: 'Intense flavor in every concentrated, silky shot.'
  },
  {
    id: 'americano',
    name: 'Americano',
    image: 'image/coffee-cup.png',
    alt: 'Americano coffee',
    description: 'A robust choice with smooth crema and depth.',
  },
  {
    id: 'latte',
    name: 'Latte',
    image: 'image/coffee-cup.png',
    alt: 'Creamy latte',
    description: 'Velvety milk meets espresso for a balanced latte.',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    image: 'image/coffee-cup.png',
    alt: 'Cappuccino drink',
    description: 'A classic favorite with foam, espresso, and warmth.'
  }
];

// Initialize cart with normalized IDs
const cart = products.reduce((state, item) => {
  const id = String(item.id).toLowerCase();
  state[id] = 0;
  return state;
}, {});

const selectors = {
  productGrid: '#product-grid',
  cartList: '#cart-list',
  totalCount: '#total-count',
  cartStatus: '#cart-status',
  clearCart: '#clear-cart'
};

function getElement(selector) {
  try {
    const element = document.querySelector(selector);
    if (!element) console.warn(`Element not found: ${selector}`);
    return element;
  } catch (err) {
    console.error(`Error querying selector ${selector}:`, err);
    return null;
  }
}

function normalizeProductId(id) {
  return String(id).toLowerCase();
}

function createProductCard(product) {
  try {
    const normalizedId = normalizeProductId(product.id);
    const article = document.createElement('article');
    article.className = 'product-card';
    article.innerHTML = `
      <img src="${product.image}" alt="${product.alt}" loading="lazy">
      <div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
      </div>
      <div class="card-actions">
        <div class="quantity-control" aria-label="Quantity control for ${product.name}">
          <button type="button" data-action="decrement" data-item="${normalizedId}" aria-label="Reduce ${product.name} quantity">−</button>
          <span class="quantity-value" id="${normalizedId}-count">0</span>
          <button type="button" data-action="increment" data-item="${normalizedId}" aria-label="Increase ${product.name} quantity">+</button>
        </div>
      </div>
    `;
    return article;
  } catch (err) {
    console.error('Failed to create product card:', err);
    return null;
  }
}

function renderProducts() {
  try {
    const grid = getElement(selectors.productGrid);
    if (!grid) return;

    // clear before rendering
    grid.innerHTML = '';

    const frag = document.createDocumentFragment();
    products.forEach(p => {
      const c = createProductCard(p);
      if (c) frag.appendChild(c);
    });
    grid.appendChild(frag);
  } catch (err) {
    console.error('Error rendering products:', err);
  }
}

function getCartTotal() {
  try {
    return Object.values(cart).reduce((s, q) => s + q, 0);
  } catch (err) {
    console.error('Error computing cart total:', err);
    return 0;
  }
}

function updateCartDisplay() {
  try {
    const totalCount = getElement(selectors.totalCount);
    const cartList = getElement(selectors.cartList);
    const cartStatus = getElement(selectors.cartStatus);
    if (!totalCount || !cartList || !cartStatus) return;

    const total = getCartTotal();
    totalCount.textContent = String(total);

    cartList.innerHTML = '';

    if (total === 0) {
      cartStatus.textContent = 'No items selected yet.';
      cartList.innerHTML = '<li class="cart-placeholder">Select an item to add it to your order.</li>';
      return;
    }

    cartStatus.textContent = 'Your selected items are listed below.';

    products.forEach(prod => {
      const id = normalizeProductId(prod.id);
      const qty = cart[id];
      if (qty && qty > 0) {
        const li = document.createElement('li');
        li.innerHTML = `<span>${prod.name}</span><strong>${qty}</strong>`;
        cartList.appendChild(li);
      }
    });
  } catch (err) {
    console.error('Error updating cart UI:', err);
  }
}

function setQuantityCounter(itemId, value) {
  try {
    const id = normalizeProductId(itemId);
    const el = getElement(`#${id}-count`);
    if (el) el.textContent = String(value);
  } catch (err) {
    console.error('Error setting counter for', itemId, err);
  }
}

function changeQuantity(itemId, delta) {
  try {
    const id = normalizeProductId(itemId);
    if (!(id in cart)) {
      console.warn('Unknown item in cart:', id);
      return;
    }
    cart[id] = Math.max(0, cart[id] + delta);
    setQuantityCounter(id, cart[id]);
    updateCartDisplay();
  } catch (err) {
    console.error('Error changing quantity:', err);
  }
}

function handleProductGridClick(e) {
  try {
    if (!e || !e.target) return;
    const btn = e.target.closest('button[data-action][data-item]');
    if (!btn) return;
    const action = btn.dataset.action;
    const item = btn.dataset.item;
    if (!action || !item) return;
    if (action === 'increment') changeQuantity(item, 1);
    else if (action === 'decrement') changeQuantity(item, -1);
  } catch (err) {
    console.error('Error handling grid click:', err);
  }
}

function clearCart() {
  try {
    products.forEach(p => {
      const id = normalizeProductId(p.id);
      cart[id] = 0;
      setQuantityCounter(id, 0);
    });
    updateCartDisplay();
  } catch (err) {
    console.error('Error clearing cart:', err);
  }
}

function attachEventListeners() {
  try {
    const grid = getElement(selectors.productGrid);
    const clearBtn = getElement(selectors.clearCart);
    if (grid) grid.addEventListener('click', handleProductGridClick);
    if (clearBtn) clearBtn.addEventListener('click', clearCart);
  } catch (err) {
    console.error('Error attaching event listeners:', err);
  }
}

function initializeApp() {
  try {
    renderProducts();
    attachEventListeners();
    updateCartDisplay();
    console.log('App initialized');
  } catch (err) {
    console.error('Initialization error:', err);
  }
}

window.addEventListener('DOMContentLoaded', initializeApp);
