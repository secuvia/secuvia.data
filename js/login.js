document.getElementById('loginBtn').addEventListener('click', login);

async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorBox = document.getElementById('error');
  const btn = document.getElementById('loginBtn');

  errorBox.innerText = '';

  if (!email || !password) {
    errorBox.innerText = 'Email and password required';
    return;
  }

  btn.disabled = true;
  btn.innerText = 'Signing in...';

  try {
    const res = await fetch('https://YOUR-BACKEND-DOMAIN/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!res.ok) {
      errorBox.innerText = 'Invalid login';
      btn.disabled = false;
      btn.innerText = 'Login';
      return;
    }

    const data = await res.json();
    localStorage.setItem('auth_token', data.token);
    window.location.href = 'dashboard.html';

  } catch {
    errorBox.innerText = 'Server unavailable';
    btn.disabled = false;
    btn.innerText = 'Login';
  }
}
