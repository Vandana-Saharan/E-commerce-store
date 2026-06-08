/**
 * Initial checks: Ensure user is logged in and cart is not empty
 */
const verifyCheckoutStatus = () => {
  const token = localStorage.getItem('token');
  const cart = getCartItems();
  
  if (!token) {
    window.location.href = 'login.html?redirect=checkout';
    return false;
  }
  
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return false;
  }
  
  return true;
};

/**
 * Render Checkout page form and summary panels
 */
const renderCheckout = () => {
  if (!verifyCheckoutStatus()) return;
  
  const container = document.getElementById('checkout-layout-container');
  const cart = getCartItems();
  
  // Calculate price totals
  const itemsPrice = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const shippingPrice = itemsPrice >= 100 ? 0 : 10;
  const taxPrice = itemsPrice * 0.15;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;
  
  container.innerHTML = `
    <div class="cart-layout">
      <!-- Left Column: Shipping Address Form -->
      <div>
        <div id="error-message" class="form-error"></div>
        <form id="checkout-form" class="form-card" style="margin: 0; max-width: 100%;">
          <h3 style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.8rem;">Shipping Details</h3>
          
          <div class="form-group">
            <label for="address" class="form-label">Street Address</label>
            <input type="text" id="address" class="form-control" placeholder="Enter street address" required>
          </div>
          
          <div class="form-group">
            <label for="city" class="form-label">City</label>
            <input type="text" id="city" class="form-control" placeholder="Enter city" required>
          </div>
          
          <div class="form-group">
            <label for="postalCode" class="form-label">Postal Code</label>
            <input type="text" id="postalCode" class="form-control" placeholder="Enter postal code" required>
          </div>
          
          <div class="form-group">
            <label for="country" class="form-label">Country</label>
            <input type="text" id="country" class="form-control" placeholder="Enter country" required>
          </div>
          
          <div class="form-group" style="margin-top: 2rem;">
            <label class="form-label">Payment Method</label>
            <div style="background-color: var(--bg-input); padding: 1rem; border: 1px solid var(--border-color); border-radius: var(--border-radius); font-weight: 700; color: var(--success); display: flex; align-items: center; gap: 0.5rem;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>
              Cash on Delivery (COD) Only
            </div>
          </div>
        </form>
      </div>
      
      <!-- Right Column: Order Items Summary Card -->
      <div class="summary-card">
        <h3 class="summary-title">Your Order</h3>
        <div id="checkout-items-list" style="margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 1rem; max-height: 250px; overflow-y: auto; padding-right: 0.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1.2rem;">
          <!-- List items dynamically -->
        </div>
        
        <div class="summary-row">
          <span>Items Subtotal</span>
          <span>$${itemsPrice.toFixed(2)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping Fee</span>
          <span>${shippingPrice === 0 ? '<span style="color: var(--success); font-weight:700;">Free</span>' : `$${shippingPrice.toFixed(2)}`}</span>
        </div>
        <div class="summary-row">
          <span>Estimated Tax (15%)</span>
          <span>$${taxPrice.toFixed(2)}</span>
        </div>
        <div class="summary-row summary-total">
          <span>Order Total</span>
          <span>$${totalPrice.toFixed(2)}</span>
        </div>
        
        <button type="submit" form="checkout-form" class="btn btn-primary" id="place-order-btn" style="width: 100%; margin-top: 1.5rem; padding: 0.8rem;">
          Place Order
        </button>
      </div>
    </div>
  `;
  
  // Render Item Previews
  const itemsList = document.getElementById('checkout-items-list');
  cart.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.style.display = 'flex';
    itemEl.style.justifyContent = 'space-between';
    itemEl.style.alignItems = 'center';
    itemEl.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.8rem;">
        <img src="${item.image}" alt="${item.name}" style="width: 45px; height: 45px; object-fit: cover; border-radius: 6px; background-color:#0c1220;">
        <span style="font-size: 0.9rem; font-weight: 500; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; max-width: 150px;">${item.name}</span>
      </div>
      <span style="font-size: 0.9rem; color: var(--text-muted); font-weight: 600;">${item.qty} × $${item.price.toFixed(2)}</span>
    `;
    itemsList.appendChild(itemEl);
  });
  
  // Register checkout submit event
  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    handleOrderSubmit(e, { itemsPrice, shippingPrice, taxPrice, totalPrice });
  });
};

/**
 * Place the Cash on Delivery order
 */
const handleOrderSubmit = async (e, prices) => {
  e.preventDefault();
  
  const token = localStorage.getItem('token');
  const cart = getCartItems();
  const errorBox = document.getElementById('error-message');
  const placeOrderBtn = document.getElementById('place-order-btn');
  
  errorBox.style.display = 'none';
  errorBox.innerText = '';
  placeOrderBtn.disabled = true;
  placeOrderBtn.innerText = 'Processing Order...';
  
  const shippingAddress = {
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    postalCode: document.getElementById('postalCode').value.trim(),
    country: document.getElementById('country').value.trim()
  };
  
  // Map cart schema to backend order items schema
  const orderItems = cart.map(item => ({
    name: item.name,
    qty: item.qty,
    image: item.image,
    price: item.price,
    product: item.product
  }));
  
  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        orderItems,
        shippingAddress,
        itemsPrice: prices.itemsPrice,
        shippingPrice: prices.shippingPrice,
        taxPrice: prices.taxPrice,
        totalPrice: prices.totalPrice
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Could not place order');
    }
    
    showToast('Order placed successfully!');
    
    // Clear shopping cart
    saveCartItems([]);
    
    // Redirect to profile to see order status
    setTimeout(() => {
      window.location.href = 'profile.html';
    }, 1500);
    
  } catch (error) {
    console.error('Order Placement Error:', error);
    errorBox.innerText = error.message;
    errorBox.style.display = 'block';
    placeOrderBtn.disabled = false;
    placeOrderBtn.innerText = 'Place Order';
  }
};

// Start rendering on load
document.addEventListener('DOMContentLoaded', renderCheckout);
