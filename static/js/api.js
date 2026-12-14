// Small wrapper around fetch() used by every page.
// - sends and receives JSON
// - adds the CSRF token header to every state-changing request
// - turns error responses into thrown Error objects with .status and .fields
(function () {
  'use strict';
  const meta = () => document.querySelector('meta[name="csrf-token"]');

  async function request(method, url, body) {
    const options = { method, credentials: 'same-origin', headers: { Accept: 'application/json' } };
    if (body !== undefined) {
      options.headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(body);
    }
    if (method !== 'GET' && method !== 'HEAD') options.headers['X-CSRF-Token'] = meta().content;

    const response = await fetch(url, options);
    let data = null;
    try { data = await response.json(); } catch (_) { /* empty or non-JSON body */ }

    // Login and logout start a new session with a new CSRF token.
    if (data && data.csrf_token) meta().content = data.csrf_token;

    if (!response.ok) {
      const info = (data && data.error) || {};
      const error = new Error(info.message || `Request failed (${response.status})`);
      error.status = response.status;
      error.code = info.code;
      error.fields = info.fields || {};
      throw error;
    }
    return data;
  }

  // Shows an API error in the page's [role=alert] element, with field details.
  function showError(element, error) {
    const details = Object.entries(error.fields || {}).map(([field, msg]) => `${field.replace('_', ' ')}: ${msg}`);
    element.textContent = [error.message, ...details].join(' ');
    element.hidden = false;
  }

  window.Api = {
    get: url => request('GET', url),
    post: (url, body) => request('POST', url, body),
    showError,
  };

  // Every page header may contain a "Log out" button.
  document.addEventListener('click', async event => {
    if (!event.target.closest('[data-action="logout"]')) return;
    try { await window.Api.post('/api/auth/logout'); } finally { location.href = '/'; }
  });
})();
