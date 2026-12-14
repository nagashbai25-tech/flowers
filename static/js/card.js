// Public card page: loads the card through the API and mounts the flower.
(function () {
  'use strict';
  const main = document.getElementById('card');
  const letter = document.getElementById('letter');
  const openButton = document.getElementById('open-letter');
  const errorBox = main.querySelector('.error');
  const FLOWERS = { tulip: canvas => window.TulipFlower.mount(canvas) };

  function setLetterOpen(open) {
    letter.hidden = !open;
    openButton.hidden = open;
    if (open) letter.focus();
  }

  Api.get(`/api/public/cards/${encodeURIComponent(main.dataset.token)}`)
    .then(({ card }) => {
      document.body.classList.replace('style-midnight', `style-${card.style}`);
      document.title = `A letter for ${card.recipient_name}`;
      document.getElementById('recipient').textContent = card.recipient_name;
      document.getElementById('message').textContent = card.message;
      document.getElementById('signature').textContent = card.signature;

      const mountFlower = FLOWERS[card.flower] || FLOWERS.tulip;
      if (!mountFlower(document.getElementById('flower'))) {
        document.body.classList.add('no-webgl');  // the letter still works without the flower
      }
      openButton.hidden = false;
    })
    .catch(error => Api.showError(errorBox, error));

  letter.tabIndex = -1;
  openButton.addEventListener('click', () => setLetterOpen(true));
  document.getElementById('close-letter').addEventListener('click', () => setLetterOpen(false));
})();
