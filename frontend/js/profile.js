/**
 * Initial check: Ensure user is logged in
 */
const verifyProfileAccess = () => {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
};

/**
 * Display User Details from Local Storage
 */
const renderProfileDetails = () => {
  const nameEl = document.getElementById('profile-name');
  const emailEl = document.getElementById('profile-email');
  const userInfoRaw = localStorage.getItem('userInfo');
  
  if (userInfoRaw && nameEl && emailEl) {
    const userInfo = JSON.parse(userInfoRaw);
    nameEl.innerText = userInfo.name || 'N/A';
    emailEl.innerText = userInfo.email || 'N/A';
  }
};

/**
 * Fetch and render user order history list
 */
const fetchOrderHistory = async () => {
  if (!verifyProfileAccess()) return;
  
  const token = localStorage.getItem('token');
  const container = document.getElementById('orders-history-container');
  
  try {
    const response = await fetch(`${API_URL}/orders/myorders`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Could not fetch order history from the server');
    }
    
    const orders = await response.json();
    
    if (orders.length === 0) {
      container.innerHTML = `
        <div style="padding: 2.5rem; text-align: center; background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--border-radius); color: var(--text-muted);">
          <h4>No orders placed yet</h4>
          <p style="margin-top: 0.5rem;">When you place an order, it will show up here.</p>
          <a href="index.html" class="btn btn-primary" style="margin-top: 1.5rem;">Browse Products</a>
        </div>
      `;
      return;
    }
    
    // Sort orders by date descending (newest first)
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    let ordersHTML = '<div style="display: flex; flex-direction: column; gap: 1.5rem;">';
    
    orders.forEach(order => {
      const orderDate = new Date(order.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      ordersHTML += `
        <div class="summary-card" style="position: static; width: 100%; padding: 1.5rem; border-color: var(--border-color);">
          <!-- Order Header details -->
          <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.8rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.8rem; margin-bottom: 1rem;">
            <div>
              <span style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); display: block; font-weight: 700;">Order ID</span>
              <span style="font-family: monospace; font-size: 0.9rem; font-weight: 600;">${order._id}</span>
            </div>
            <div>
              <span style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); display: block; font-weight: 700;">Placed On</span>
              <span style="font-size: 0.9rem; font-weight: 600;">${orderDate}</span>
            </div>
            <div>
              <span style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); display: block; font-weight: 700;">Total Amount</span>
              <span style="font-size: 1.1rem; font-weight: 800; color: var(--primary-hover);">$${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
          
          <!-- Order Items list inside order -->
          <div style="display: flex; flex-direction: column; gap: 0.8rem; margin-bottom: 1.2rem;">
            ${order.orderItems.map(item => `
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                  <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; background-color: #0c1220;">
                  <span style="font-size: 0.9rem; font-weight: 500; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; max-width: 250px;">${item.name}</span>
                </div>
                <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600;">${item.qty} × $${item.price.toFixed(2)}</span>
              </div>
            `).join('')}
          </div>
          
          <!-- Status Info Footer -->
          <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.8rem; border-top: 1px solid var(--border-color); padding-top: 0.8rem; font-size: 0.85rem;">
            <div>
              <span style="color: var(--text-muted);">Payment:</span>
              <span style="font-weight: 700; margin-left: 0.2rem; color: ${order.isPaid ? 'var(--success)' : 'var(--warning)'};">
                ${order.isPaid ? 'Paid' : 'COD (Cash on Delivery)'}
              </span>
            </div>
            <div>
              <span style="color: var(--text-muted);">Delivery Status:</span>
              <span style="font-weight: 700; margin-left: 0.2rem; color: ${order.isDelivered ? 'var(--success)' : 'var(--warning)'};">
                ${order.isDelivered ? 'Delivered' : 'Pending'}
              </span>
            </div>
          </div>
        </div>
      `;
    });
    
    ordersHTML += '</div>';
    container.innerHTML = ordersHTML;
    
  } catch (error) {
    console.error('Error fetching order history:', error);
    container.innerHTML = `
      <div style="text-align: center; padding: 2.5rem; color: var(--error);">
        <h4>Error Loading Orders</h4>
        <p>${error.message}</p>
        <button class="btn btn-primary" onclick="fetchOrderHistory()" style="margin-top: 1rem;">Try Again</button>
      </div>
    `;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  renderProfileDetails();
  fetchOrderHistory();
});
