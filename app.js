const INSTAGRAM_URL = 'https://www.instagram.com/';

const modal = document.getElementById('cookiesModal');
const status = document.getElementById('sessionStatus');

function callNative(action) {
  if (window.IGBrowser) {
    window.IGBrowser.postMessage(action);
  } else {
    alert('Native WebView is not connected yet.');
  }
}

document.getElementById('cookiesBtn').onclick = () => {
  modal.classList.add('show');
};

document.getElementById('closeCookiesBtn').onclick = () => {
  modal.classList.remove('show');
};

document.getElementById('homeBtn').onclick = () => callNative('home');
document.getElementById('reloadBtn').onclick = () => callNative('reload');
document.getElementById('refreshBtn').onclick = () => callNative('reload');
document.getElementById('backBtn').onclick = () => callNative('back');
document.getElementById('forwardBtn').onclick = () => callNative('forward');

document.getElementById('clearCookiesBtn').onclick = () => {
  if (confirm('Clear Instagram cookies?')) {
    callNative('clearCookies');
  }
};

document.getElementById('clearBtn').onclick = () => {
  if (confirm('Clear all Instagram browser data?')) {
    callNative('clearAllData');
  }
};

window.updateSessionStatus = (value) => {
  status.textContent = value;
};

status.textContent = 'Instagram WebView';
