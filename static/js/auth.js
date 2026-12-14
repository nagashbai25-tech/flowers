// Login / registration page.
(function () {
  'use strict';
  const form = document.getElementById('auth-form');
  const errorBox = form.querySelector('.error');
  const submit = form.querySelector('button[type="submit"]');
  let mode = 'login';

  document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
    mode = tab.dataset.tab;
    document.querySelectorAll('.tab').forEach(t => {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-selected', String(t === tab));
    });
    form.querySelector('[data-only="register"]').hidden = mode !== 'register';
    form.password.autocomplete = mode === 'register' ? 'new-password' : 'current-password';
    submit.textContent = mode === 'register' ? 'Create account' : 'Log in';
    errorBox.hidden = true;
  }));

  form.addEventListener('submit', async event => {
    event.preventDefault();
    errorBox.hidden = true;
    submit.disabled = true;
    try {
      await Api.post(`/api/auth/${mode}`, {
        username: form.username.value.trim(),
        password: form.password.value,
      });
      location.href = '/dashboard';
    } catch (error) {
      Api.showError(errorBox, error);
      submit.disabled = false;
    }
  });
})();
