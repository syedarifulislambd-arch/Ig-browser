
import { registerPlugin } from '@capacitor/core';

const IGBrowser = registerPlugin('IGBrowser');
const INSTAGRAM_URL = 'https://www.instagram.com/';

// Elements
const modal = document.getElementById('cookiesModal');
const status = document.getElementById('sessionStatus');
const content = document.getElementById('browserContent');
const addressBar = document.getElementById('addressBar');

// Native browser
let browserStarted = false;
let resizeTimer = null;

function updateStatus(message) {
  if (status) {
    status.textContent = message;
  }
}

// Open Instagram inside browserContent
async function updateInstagramView() {
  if (!content) return;

  const rect = content.getBoundingClientRect();

  if (!rect.width || !rect.height) {
    setTimeout(updateInstagramView, 300);
    return;
  }

  updateStatus('Opening Instagram...');

  try {
    await IGBrowser.open({
      url: INSTAGRAM_URL,
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height
    });

    browserStarted = true;
    updateStatus('Instagram browser ready');

  } catch (error) {
    console.error('Instagram WebView:', error);
    updateStatus(
      'Error: ' + (error?.message || 'Unable to open Instagram')
    );
  }
}

// Native actions
async function callNative(action) {
  const methods = {
    home: () => IGBrowser.home(),
    reload: () => IGBrowser.reload(),
    back: () => IGBrowser.back(),
    forward: () => IGBrowser.forward(),
    clearCookies: () => IGBrowser.clearCookies(),
    clearAllData: () => IGBrowser.clearAllData()
  };

  if (!methods[action]) return;

  try {
    if (!browserStarted &&
        action !== 'clearCookies' &&
        action !== 'clearAllData') {
      await updateInstagramView();
    }

    await methods[action]();

    if (action === 'home') {
      if (addressBar) {
        addressBar.value = INSTAGRAM_URL;
      }
    }

    if (action === 'clearCookies') {
      updateStatus('Cookies cleared');
    }

    if (action === 'clearAllData') {
      updateStatus('All browser data cleared');
    }

  } catch (error) {
    console.error('Native action error:', error);
    updateStatus(
      'Error: ' + (error?.message || 'Action failed')
    );
  }
}

// Cookies modal
document.getElementById('cookiesBtn')?.addEventListener(
  'click',
  () => {
    modal?.classList.add('show');
  }
);

document.getElementById('closeCookiesBtn')?.addEventListener(
  'click',
  () => {
    modal?.classList.remove('show');
  }
);

// Home
document.getElementById('homeBtn')?.addEventListener(
  'click',
  () => callNative('home')
);

// Reload buttons
document.getElementById('reloadBtn')?.addEventListener(
  'click',
  () => callNative('reload')
);

document.getElementById('refreshBtn')?.addEventListener(
  'click',
  () => callNative('reload')
);

// Back
document.getElementById('backBtn')?.addEventListener(
  'click',
  () => callNative('back')
);

// Forward
document.getElementById('forwardBtn')?.addEventListener(
  'click',
  () => callNative('forward')
);

// Clear cookies
document.getElementById('clearCookiesBtn')?.addEventListener(
  'click',
  async () => {
    if (confirm('Clear Instagram cookies?')) {
      await callNative('clearCookies');
    }
  }
);

// Clear all data
document.getElementById('clearBtn')?.addEventListener(
  'click',
  async () => {
    if (confirm('Clear all Instagram browser data?')) {
      await callNative('clearAllData');
    }
  }
);

// Session status callback
window.updateSessionStatus = updateStatus;

// Resize handling
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);

  resizeTimer = setTimeout(() => {
    updateInstagramView();
  }, 300);
});

// Start browser
updateStatus('Connecting to Instagram...');

window.addEventListener('load', () => {
  setTimeout(updateInstagramView, 300);
});

// Fallback if load event already happened
if (document.readyState === 'complete') {
  setTimeout(updateInstagramView, 300);
}
