// Demo only: no real authentication, and the password is never saved
const signup = new URLSearchParams(location.search).get('mode') === 'signup';

app.innerHTML = `<form id="auth" class="card auth stack">
  <h1>${signup ? 'Create account' : 'Welcome back'}</h1>
  <p class="muted">Demo mode: please don't use a real password.</p>
  ${signup ? '<input class="field" name="name" required placeholder="Full name">' : ''}
  <input class="field" name="email" type="email" required placeholder="Email">
  <input class="field" name="password" type="password" required minlength="6" placeholder="Password (6+ characters)">
  <button class="btn full">${signup ? 'Sign up' : 'Log in'}</button>
  <p>${signup ? 'Already have an account? <a class="link" href="login.html">Log in</a>' : 'New here? <a class="link" href="login.html?mode=signup">Sign up</a>'}</p>
</form>`;

$('#auth').addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, email } = Object.fromEntries(new FormData(e.target));
  save('fc_user', { name: name || email.split('@')[0], email });
  location.href = 'index.html';
});
