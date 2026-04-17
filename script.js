const timeEl = document.querySelector('[data-testid="test-user-time"]');

function updateTime() {
  timeEl.textContent = `Current time: ${Date.now()} ms`;
}

// Update time immediately and then every 500ms
updateTime();
setInterval(updateTime, 500);
