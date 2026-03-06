// Handles login form submission via AJAX to backend

document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.webmail-box form');
  if (!form) return;
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const email = form.email.value;
    const password = form.password.value;
    const captcha = form.captcha.value;
    const data = { email, password, captcha };
    try {
      const res = await fetch('server/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      if (result.success) {
        alert('Login submitted!');
        form.reset();
      } else {
        alert(result.error || 'Login failed.');
      }
    } catch (err) {
      alert('Network error.');
    }
  });
});
