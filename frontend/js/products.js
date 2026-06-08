/**
 * Fetch and display all products on the home page
 */
const fetchProducts = async () => {
  const container = document.getElementById('products-container');
  
  try {
    const response = await fetch(`${API_URL}/products`);
    
    if (!response.ok) {
      throw new Error('Could not fetch products from the server');
    }
    
    const products = await response.json();
    
    if (products.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <h3>No products found</h3>
          <p>Please seed the database or add some products.</p>
        </div>
      `;
      return;
    }
    
    // Build the products grid html
    let gridHTML = '<div class="products-grid">';
    
    products.forEach(product => {
      // Check if product is in stock
      const isOutOfStock = product.countInStock <= 0;
      
      gridHTML += `
        <div class="product-card" id="product-${product._id}">
          <a href="product.html?id=${product._id}" class="product-img-wrapper">
            <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
          </a>
          <div class="product-info">
            <span class="product-category">${product.category}</span>
            <a href="product.html?id=${product._id}">
              <h3 class="product-name">${product.name}</h3>
            </a>
            <div class="product-meta">
              <span class="product-price">$${product.price.toFixed(2)}</span>
              ${isOutOfStock 
                ? '<span style="color: var(--error); font-size: 0.85rem; font-weight: 700;">Out of Stock</span>' 
                : `<a href="product.html?id=${product._id}" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Details</a>`
              }
            </div>
          </div>
        </div>
      `;
    });
    
    gridHTML += '</div>';
    container.innerHTML = gridHTML;
    
  } catch (error) {
    console.error('Error fetching products:', error);
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--error);">
        <h3>Error Loading Products</h3>
        <p>${error.message || 'Something went wrong while connecting to the database.'}</p>
        <button class="btn btn-primary" onclick="fetchProducts()" style="margin-top: 1.5rem;">Try Again</button>
      </div>
    `;
  }
};

// Fetch products when page loads
document.addEventListener('DOMContentLoaded', fetchProducts);
