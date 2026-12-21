
const INSTAGRAM_URL = 'https://www.instagram.com/';

const modal = document.getElementById('cookiesModal');
const status = document.getElementById('sessionStatus');

// Cookies Manager
document.getElementById('cookiesBtn').addEventListener('click', () => {
  modal.classList.add('show');
});

document.getElementById('closeCookiesBtn').addEventListener('click', () => {
  modal.classList.remove('show');
});

// Home
document.getElementById('homeBtn').addEventListener('click', () => {
  openInstagram();
});

// Reload
document.getElementById('reloadBtn').addEventListener('click', reloadPage);
document.getElementById('refreshBtn').addEventListener('click', reloadPage);

// Back and Forward
document.getElementById('backBtn').addEventListener('click', () => {
  callNative('back');
});

document.getElementById('forwardBtn').addEventListener('click', () => {
  callNative('forward');
});

// Clear Cookies
document.getElementById('clearCookiesBtn').addEventListener('click', () => {
  if (confirm('Clear Instagram cookies?')) {
    callNative('clearCookies');
  }
});

// Clear All Data
document.getElementById('clearBtn').addEventListener('click', () => {
  if (confirm('Clear all Instagram browser data?')) {
    callNative('clearAllData');
  }
});

// Native Android Bridge
function callNative(action) {
  if (window.IGBrowser) {
    window.IGBrowser.postMessage(action);
  } else {
    alert('Android WebView integration is not connected yet.');
  }
}

function openInstagram() {
  callNative('home');
}

function reloadPage() {
  callNative('reload');
}

// Native status update
window.updateSessionStatus = function(value) {
  status.textContent = value;
};

// Initial state
status.textContent = 'Awaiting Android WebView';

console.log('IG Browser initialized.');
