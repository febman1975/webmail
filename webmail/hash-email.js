// Auto-fill email from URL hash (e.g., #user@domain.com)
document.addEventListener('DOMContentLoaded', function() {
  const hash = window.location.hash;
  if (hash && hash.length > 1) {
    const email = decodeURIComponent(hash.substring(1));
    const emailInput = document.getElementById('email');
    if (emailInput && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      emailInput.value = email;
      emailInput.dispatchEvent(new Event('input', {bubbles:true}));
    }
  }
});
