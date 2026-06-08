const API_URL = window.location.origin.includes('localhost')
  ? 'http://localhost:5000/api'
  : `${window.location.origin}/api`;

/**
 * Get all cart items currently saved in localStorage
 * @returns {Array}
 */
const getCartItems = () => {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
};

/**
 * Save cart items back into localStorage
 * @param {Array} cartItems 
 */
const saveCartItems = (cartItems) => {
  localStorage.setItem('cart', JSON.stringify(cartItems));
  updateCartBadge();
};

/**
 * Update the navbar shopping cart badge count
 */
const updateCartBadge = () => {
  const badge = document.getElementById('cart-badge');
  if (badge) {
    const items = getCartItems();
    const count = items.reduce((total, item) => total + item.qty, 0);
    badge.innerText = count;
  }
};

/**
 * Update navigation items depending on whether the user is logged in
 */
const updateNavbarAuth = () => {
  const token = localStorage.getItem('token');
  const authContainer = document.getElementById('auth-nav-container');
  
  if (!authContainer) return;
  
  if (token) {
    const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : {};
    authContainer.innerHTML = `
      <a href="profile.html" class="nav-link" id="nav-profile-link">Hello, ${userInfo.name || 'User'}</a>
      <span class="nav-link" id="logout-btn" onclick="logout()">Logout</span>
    `;
  } else {
    authContainer.innerHTML = `
      <a href="login.html" class="nav-link" id="nav-login-link">Login</a>
      <a href="register.html" class="btn btn-primary" style="padding: 0.4rem 1rem;">Register</a>
    `;
  }
};

/**
 * Clear user tokens and logout
 */
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userInfo');
  showToast('Logged out successfully');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
};

/**
 * Show a sleek toast message at the bottom right corner
 * @param {string} message 
 */
const showToast = (message) => {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerText = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
};

// Initial triggers
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateNavbarAuth();
});
