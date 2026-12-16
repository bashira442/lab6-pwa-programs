const checkBtn = document.getElementById('checkBtn');
const statusOutput = document.getElementById('statusOutput');
const networkBadge = document.getElementById('networkBadge');

let checkCount = 0;

checkBtn.addEventListener('click', () => {
  checkCount += 1;
  statusOutput.textContent = `Статус: пакет проверен (${checkCount} раз) — кэш готов к офлайн-работе`;
});

function updateNetworkStatus() {
  if (navigator.onLine) {
    networkBadge.textContent = 'Сеть: онлайн';
  } else {
    networkBadge.textContent = 'Сеть: офлайн (работа из кэша SW)';
  }
}

window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
updateNetworkStatus();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => console.log('Service Worker registered:', reg.scope))
      .catch((err) => console.error('SW registration failed:', err));
  });
}
