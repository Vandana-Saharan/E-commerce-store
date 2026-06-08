/**
 * Helper to get the redirect query parameter from the URL
 * @returns {string|null}
 */
const getRedirectParam = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get('redirect');
};

/**
 * Configure registration page link to preserve the redirect query param
 */
const configureRedirectLinks = () => {
  const redirect = getRedirectParam();
  const registerLink = document.getElementById('register-redirect-link');
  
  if (redirect && registerLink) {
    registerLink.href = `register.html?redirect=${redirect}`;
  }
};

/**
 * Handle Login Form Submit
 */
const handleLoginSubmit = async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const errorBox = document.getElementById('error-message');
  
  // Clear any existing errors
  errorBox.style.display = 'none';
  errorBox.innerText = '';
  
  try {
    const response = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Authentication failed');
    }
    
    // Save authentication details to localStorage
    localStorage.setItem('token', data.token);
    localStorage.setItem('userInfo', JSON.stringify({
      _id: data._id,
      name: data.name,
      email: data.email,
    }));
    
    showToast('Login successful!');
    
    // Redirect to requested page or Home Page
    let redirectTarget = getRedirectParam() || 'index.html';
    if (!redirectTarget.endsWith('.html')) {
      redirectTarget += '.html';
    }
    
    setTimeout(() => {
      window.location.href = redirectTarget;
    }, 1000);
    
  } catch (error) {
    console.error('Login Error:', error);
    errorBox.innerText = error.message;
    errorBox.style.display = 'block';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  configureRedirectLinks();
  
  const form = document.getElementById('login-form');
  if (form) {
    form.addEventListener('submit', handleLoginSubmit);
  }
});
