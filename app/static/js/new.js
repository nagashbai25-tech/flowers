const nameInput = document.getElementById('name');
const messageInput = document.getElementById('message');
const sendButton = document.getElementById('send');
const errorBox = document.getElementById('error');
const resultBox = document.getElementById('result');
const link = document.getElementById('link');

function showError(text) {
  errorBox.textContent = text;   // textContent, not innerHTML: safe against XSS
  errorBox.hidden = false;
  resultBox.hidden = true;
}

sendButton.addEventListener('click', async () => {
  errorBox.hidden = true;
  sendButton.disabled = true;

  try {
    const response = await fetch('/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipient_name: nameInput.value,
        message: messageInput.value,
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      showError(data.error || 'Something went wrong');
      return;
    }

    const fullUrl = location.origin + data.url;
    link.textContent = fullUrl;
    link.href = fullUrl;
    resultBox.hidden = false;
  } catch (err) {
    showError('Cannot reach the server');
  } finally {
    sendButton.disabled = false;
  }
});
