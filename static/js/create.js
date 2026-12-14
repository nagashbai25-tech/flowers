// "New card" form.
(function () {
  'use strict';
  const form = document.getElementById('card-form');
  // form.elements, not form.style etc.: a field named "style" would clash with form.style.
  const fields = form.elements;
  const errorBox = form.querySelector('.error');
  const submit = form.querySelector('button[type="submit"]');
  const result = document.getElementById('result');
  const shareInput = document.getElementById('share-url');

  fields.message.addEventListener('input', () => {
    document.getElementById('count').textContent = fields.message.value.length;
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    errorBox.hidden = true;
    submit.disabled = true;
    try {
      const { card } = await Api.post('/api/cards', {
        recipient_name: fields.recipient_name.value,
        message: fields.message.value,
        signature: fields.signature.value,
        style: fields.style.value,
        flower: fields.flower.value,
      });
      shareInput.value = card.share_url;
      document.getElementById('open-link').href = card.share_url;
      form.hidden = true;
      result.hidden = false;
    } catch (error) {
      if (error.status === 401) { location.href = '/'; return; }
      Api.showError(errorBox, error);
      submit.disabled = false;
    }
  });

  document.getElementById('copy-link').addEventListener('click', async event => {
    await navigator.clipboard.writeText(shareInput.value);
    event.target.textContent = 'Copied';
  });
})();
