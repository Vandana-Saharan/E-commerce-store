/**
 * Get product details based on "?id=..." URL query parameter
 */
const getProductId = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
};

const fetchProductDetail = async () => {
  const id = getProductId();
  const container = document.getElementById('product-detail-container');
  
  if (!id) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--error);">
        <h3>No Product ID Provided</h3>
        <p>Please go back to the <a href="index.html" style="text-decoration: underline;">Home Page</a>.</p>
      </div>
    `;
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/products/${id}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Product not found in our store');
      } else if (response.status === 400) {
        throw new Error('Invalid Product ID format');
      } else {
        throw new Error('Could not fetch product details');
      }
    }
    
    const product = await response.json();
    const isOutOfStock = product.countInStock <= 0;
    
    container.innerHTML = `
      <div class="product-detail-layout">
        <!-- Left: Product Image -->
        <div class="detail-img-container">
          <img src="${product.image}" alt="${product.name}" class="detail-img" id="detail-product-image">
        </div>
        
        <!-- Right: Product Information & Action -->
        <div class="detail-content">
          <span class="stock-badge ${isOutOfStock ? 'out-of-stock' : 'in-stock'}">
            ${isOutOfStock ? 'Out of Stock' : 'In Stock'}
          </span>
          
          <h1 class="detail-title">${product.name}</h1>
          <div class="detail-price">$${product.price.toFixed(2)}</div>
          
          <h3 class="detail-desc-title">Description</h3>
          <p class="detail-desc">${product.description}</p>
          
          <div class="action-row">
            ${isOutOfStock ? '' : `
              <div class="qty-selector">
                <button class="qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
                <span class="qty-value" id="qty-value">1</span>
                <button class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
              </div>
            `}
            
            <button class="btn btn-primary" id="add-to-cart-btn" ${isOutOfStock ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              ${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    `;
    
    // Setup quantity selector and add-to-cart events if in stock
    if (!isOutOfStock) {
      setupCartEvents(product);
    }
    
  } catch (error) {
    console.error('Error fetching product details:', error);
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--error);">
        <h3>Error Loading Product Details</h3>
        <p>${error.message}</p>
        <a href="index.html" class="btn btn-primary" style="margin-top: 1.5rem;">Back to Products</a>
      </div>
    `;
  }
};

/**
 * Configure DOM events for product quantity increments and adding to cart
 * @param {Object} product 
 */
const setupCartEvents = (product) => {
  const minusBtn = document.getElementById('qty-minus');
  const plusBtn = document.getElementById('qty-plus');
  const qtyValue = document.getElementById('qty-value');
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  
  let quantity = 1;
  const maxStock = product.countInStock;
  
  minusBtn.addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      qtyValue.innerText = quantity;
    }
  });
  
  plusBtn.addEventListener('click', () => {
    if (quantity < maxStock) {
      quantity++;
      qtyValue.innerText = quantity;
    } else {
      showToast(`Only ${maxStock} items available in stock`);
    }
  });
  
  addToCartBtn.addEventListener('click', () => {
    const cart = getCartItems();
    
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => item.product === product._id);
    
    if (existingItemIndex !== -1) {
      // Item exists, increase quantity up to max stock
      const newQty = cart[existingItemIndex].qty + quantity;
      if (newQty > maxStock) {
        cart[existingItemIndex].qty = maxStock;
        showToast(`Updated cart to maximum available stock (${maxStock})`);
      } else {
        cart[existingItemIndex].qty = newQty;
        showToast(`Added ${quantity} more to your cart`);
      }
    } else {
      // New item, push to cart
      cart.push({
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: quantity,
        countInStock: maxStock // Save stock limit to make cart page checks easier
      });
      showToast(`Added ${quantity} ${product.name} to cart`);
    }
    
    saveCartItems(cart);
  });
};

// Load product details on load
document.addEventListener('DOMContentLoaded', fetchProductDetail);
