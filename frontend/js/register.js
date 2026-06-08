/**
 * Helper to get the redirect query parameter from the URL
 * @returns {string|null}
 */
const getRedirectParam = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get('redirect');
};

/**
 * Configure login page link to preserve the redirect query param
 */
const configureRedirectLinks = () => {
  const redirect = getRedirectParam();
  const loginLink = document.getElementById('login-redirect-link');
  
  if (redirect && loginLink) {
    loginLink.href = `login.html?redirect=${redirect}`;
  }
};

/**
 * Handle Registration Form Submit
 */
const handleRegisterSubmit = async (e) => {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirm-password').value;
  const errorBox = document.getElementById('error-message');
  
  // Clear any existing errors
  errorBox.style.display = 'none';
  errorBox.innerText = '';
  
  // Client-side validation: Password match
  if (password !== confirmPassword) {
    errorBox.innerText = 'Passwords do not match';
    errorBox.style.display = 'block';
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Registration failed');
    }
    
    // Save credentials to localStorage
    localStorage.setItem('token', data.token);
    localStorage.setItem('userInfo', JSON.stringify({
      _id: data._id,
      name: data.name,
      email: data.email,
    }));
    
    showToast('Registration successful! Welcome.');
    
    // Redirect to requested page or Home Page
    let redirectTarget = getRedirectParam() || 'index.html';
    if (!redirectTarget.endsWith('.html')) {
      redirectTarget += '.html';
    }
    
    setTimeout(() => {
      window.location.href = redirectTarget;
    }, 1000);
    
  } catch (error) {
    console.error('Registration Error:', error);
    errorBox.innerText = error.message;
    errorBox.style.display = 'block';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  configureRedirectLinks();
  
  const form = document.getElementById('register-form');
  if (form) {
    form.addEventListener('submit', handleRegisterSubmit);
  }
});
