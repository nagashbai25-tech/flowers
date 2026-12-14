// Lists the logged-in user's cards.
(function () {
  'use strict';
  const list = document.getElementById('cards');
  const template = document.getElementById('card-item');
  const errorBox = document.querySelector('.error');

  function render(card) {
    const item = template.content.firstElementChild.cloneNode(true);
    // textContent (never innerHTML) so a message can't inject HTML/script.
    item.querySelector('.recipient').textContent = card.recipient_name;
    const excerpt = card.message.length > 140 ? card.message.slice(0, 140) + '…' : card.message;
    item.querySelector('.excerpt').textContent = excerpt;
    item.querySelector('.style').textContent = card.style;
    const time = item.querySelector('time');
    time.dateTime = card.created_at;
    time.textContent = new Date(card.created_at).toLocaleString();
    item.querySelector('.open').href = card.share_url;
    const copy = item.querySelector('.copy');
    copy.addEventListener('click', async () => {
      await navigator.clipboard.writeText(card.share_url);
      copy.textContent = 'Copied';
      setTimeout(() => { copy.textContent = 'Copy link'; }, 1500);
    });
    return item;
  }

  Api.get('/api/cards')
    .then(({ cards }) => {
      document.getElementById('empty').hidden = cards.length > 0;
      list.replaceChildren(...cards.map(render));
    })
    .catch(error => {
      if (error.status === 401) { location.href = '/'; return; }
      Api.showError(errorBox, error);
    });
})();
