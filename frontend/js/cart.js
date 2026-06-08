/**
 * Render cart items and summary totals on the cart page
 */
const renderCart = () => {
  const container = document.getElementById('cart-container');
  const cart = getCartItems();
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 4rem 2rem; background-color: var(--bg-card); border-radius: var(--border-radius); border: 1px solid var(--border-color);">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--text-muted); margin-bottom: 1.5rem;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        <h3 style="margin-bottom: 0.5rem; font-size: 1.4rem;">Your cart is empty</h3>
        <p style="color: var(--text-muted); margin-bottom: 2rem;">Add some products to your shopping cart to see them here.</p>
        <a href="index.html" class="btn btn-primary">Go Shopping</a>
      </div>
    `;
    return;
  }
  
  // 1. Calculate pricing totals
  const itemsPrice = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const shippingPrice = itemsPrice >= 100 ? 0 : 10; // Free shipping for orders $100+
  const taxPrice = itemsPrice * 0.15; // 15% flat tax rate
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  // 2. Build Cart Page Layout
  container.innerHTML = `
    <div class="cart-layout">
      <!-- Left: Cart Items List -->
      <div class="cart-items-list" id="cart-items-list">
        <!-- Rendered dynamically below -->
      </div>
      
      <!-- Right: Summary Box -->
      <div class="summary-card">
        <h3 class="summary-title">Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal (${cart.reduce((sum, item) => sum + item.qty, 0)} items)</span>
          <span>$${itemsPrice.toFixed(2)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span>${shippingPrice === 0 ? '<span style="color: var(--success); font-weight:700;">Free</span>' : `$${shippingPrice.toFixed(2)}`}</span>
        </div>
        <div class="summary-row">
          <span>Estimated Tax (15%)</span>
          <span>$${taxPrice.toFixed(2)}</span>
        </div>
        <div class="summary-row summary-total">
          <span>Total</span>
          <span>$${totalPrice.toFixed(2)}</span>
        </div>
        
        <button class="btn btn-primary" id="checkout-btn" style="width: 100%; margin-top: 1.5rem; padding: 0.8rem;">
          Proceed to Checkout
        </button>
      </div>
    </div>
  `;

  // 3. Render Items
  const itemsList = document.getElementById('cart-items-list');
  cart.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'cart-item';
    itemCard.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
      </div>
      
      <div class="qty-selector">
        <button class="qty-btn minus-btn" data-id="${item.product}">−</button>
        <span class="qty-value">${item.qty}</span>
        <button class="qty-btn plus-btn" data-id="${item.product}">+</button>
      </div>
      
      <button class="cart-item-remove-btn" data-id="${item.product}" aria-label="Remove item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
        Remove
      </button>
    `;
    itemsList.appendChild(itemCard);
  });

  // 4. Configure Event Listeners
  setupCartActionEvents();
};

/**
 * Configure DOM events inside the Cart page
 */
const setupCartActionEvents = () => {
  // Plus Buttons
  document.querySelectorAll('.plus-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      const cart = getCartItems();
      const itemIndex = cart.findIndex(item => item.product === id);
      
      if (itemIndex !== -1) {
        const item = cart[itemIndex];
        if (item.qty < item.countInStock) {
          cart[itemIndex].qty++;
          saveCartItems(cart);
          renderCart();
        } else {
          showToast(`Only ${item.countInStock} items available in stock`);
        }
      }
    });
  });

  // Minus Buttons
  document.querySelectorAll('.minus-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      const cart = getCartItems();
      const itemIndex = cart.findIndex(item => item.product === id);
      
      if (itemIndex !== -1) {
        const item = cart[itemIndex];
        if (item.qty > 1) {
          cart[itemIndex].qty--;
          saveCartItems(cart);
          renderCart();
        }
      }
    });
  });

  // Remove Buttons
  document.querySelectorAll('.cart-item-remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Handle clicks on svg child element too
      const btnEl = e.target.closest('.cart-item-remove-btn');
      const id = btnEl.getAttribute('data-id');
      let cart = getCartItems();
      const item = cart.find(x => x.product === id);
      
      cart = cart.filter(item => item.product !== id);
      saveCartItems(cart);
      showToast(`Removed ${item ? item.name : 'item'} from cart`);
      renderCart();
    });
  });

  // Checkout Button
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const token = localStorage.getItem('token');
      if (token) {
        window.location.href = 'checkout.html';
      } else {
        window.location.href = 'login.html?redirect=checkout';
      }
    });
  }
};

// Render cart on page load
document.addEventListener('DOMContentLoaded', renderCart);
