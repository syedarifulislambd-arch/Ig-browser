
import { registerPlugin } from '@capacitor/core';

const IGBrowser = registerPlugin('IGBrowser');
const INSTAGRAM_URL = 'https://www.instagram.com/';

const modal = document.getElementById('cookiesModal');
const status = document.getElementById('sessionStatus');
const content = document.getElementById('browserContent');

function updateInstagramView() {
  if (!content) return;

  const rect = content.getBoundingClientRect();

  IGBrowser.open({
    url: INSTAGRAM_URL,
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height
  }).catch(error => {
    console.error('Instagram WebView:', error);
    status.textContent = 'Instagram could not load';
  });
}

function callNative(action) {
  const methods = {
    home: () => IGBrowser.home(),
    reload: () => IGBrowser.reload(),
    back: () => IGBrowser.back(),
    forward: () => IGBrowser.forward(),
    clearCookies: () => IGBrowser.clearCookies(),
    clearAllData: () => IGBrowser.clearAllData()
  };

  if (methods[action]) {
    methods[action]().catch(console.error);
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

window.updateSessionStatus = value => {
  status.textContent = value;
};

status.textContent = 'Opening Instagram...';

window.addEventListener('resize', updateInstagramView);

requestAnimationFrame(updateInstagramView);
