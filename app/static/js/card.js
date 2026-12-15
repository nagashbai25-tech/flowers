const token = document.getElementById('card').dataset.token;

async function loadCard() {
  const response = await fetch('/api/public/cards/' + encodeURIComponent(token));
  if (!response.ok) {
    document.getElementById('card-name').textContent = 'Card not found';
    return;
  }
  const data = await response.json();
  
  document.getElementById('card-name').textContent = 'Dear ' + data.card.recipient_name + ',';
  document.getElementById('card-message').textContent = data.card.message;
}

TulipFlower.mount(document.getElementById('flower'));
loadCard();
