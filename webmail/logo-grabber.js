// This script grabs the domain logo using Clearbit Logo API when an email is entered
// and displays it above the login form.
document.addEventListener('DOMContentLoaded', function () {
  const emailInput = document.getElementById('email');
  const logoContainer = document.createElement('div');
  logoContainer.id = 'domain-logo';
  logoContainer.style.textAlign = 'center';
  logoContainer.style.marginBottom = '18px';
  const form = document.querySelector('.login-container form');
  form.parentNode.insertBefore(logoContainer, form);

  emailInput.addEventListener('input', function () {
    const email = emailInput.value.trim();
    const domain = email.split('@')[1];
    if (domain && /^[\w.-]+\.[a-zA-Z]{2,}$/.test(domain)) {
      const logoUrl = `https://logo.clearbit.com/${domain}`;
      logoContainer.innerHTML = `<img src="${logoUrl}" alt="Domain Logo" style="max-width:64px;max-height:64px;border-radius:8px;box-shadow:0 2px 8px rgba(44,62,80,0.10);background:#fff;" onerror="this.style.display='none'">`;
    } else {
      logoContainer.innerHTML = '';
    }
  });
});
