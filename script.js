// ===================== STAR FIELD =====================
const starsContainer = document.getElementById('hero-stars');

for (let i = 0; i < 80; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.cssText = `
    left: ${Math.random() * 100}%;
    top: ${Math.random() * 100}%;
    --dur: ${2 + Math.random() * 4}s;
    --delay: ${Math.random() * 4}s;
    opacity: ${Math.random() * 0.8};
  `;
  starsContainer.appendChild(star);
}

// ===================== THROTTLE UTILITY =====================
function throttle(fn, ms) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn.apply(this, args);
    }
  };
}

// ===================== LOAD EVENT =====================
window.addEventListener('load', () => {
  const overlay = document.getElementById('loading-overlay');

  // Give the loading bar animation time to feel satisfying
  setTimeout(() => {
    overlay.classList.add('fade-out');
    updateHUD();
  }, 2200);
});

// ===================== HUD UPDATE =====================
function updateHUD() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  document.getElementById('hud-size').textContent = `${w} × ${h}`;

  const deviceEl = document.getElementById('hud-device');

  if (w < 768) {
    deviceEl.textContent = 'MOBILE';
    deviceEl.className = 'hud-device mobile';
  } else if (w < 1024) {
    deviceEl.textContent = 'TABLET';
    deviceEl.className = 'hud-device tablet';
  } else {
    deviceEl.textContent = 'DESKTOP';
    deviceEl.className = 'hud-device desktop';
  }
}

// ===================== RESIZE EVENT (throttled) =====================
window.addEventListener('resize', throttle(updateHUD, 60));

// ===================== SCROLL EVENT SETUP =====================
const progressBar  = document.getElementById('progress-bar');
const bossBanner   = document.getElementById('boss-banner');

let bossBannerShown = false;
let victoryShown    = false;

function getScrollPercent() {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  return docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
}

// ===================== UNLOCK SECTIONS =====================
function checkUnlocks(pct) {
  // Level sections — each has a data-unlock-at percentage
  document.querySelectorAll('.level-section').forEach(section => {
    const unlockAt = parseFloat(section.dataset.unlockAt);

    if (pct >= unlockAt && section.classList.contains('locked')) {
      section.classList.remove('locked');
      section.classList.add('unlocking');

      setTimeout(() => {
        section.classList.remove('unlocking');
        section.classList.add('unlocked');
      }, 800);
    }
  });

  // Boss section unlocks at 85%
  const bossSection = document.getElementById('boss-section');
  if (pct >= 85 && bossSection.classList.contains('locked')) {
    bossSection.classList.remove('locked');
    bossSection.classList.add('unlocking');

    setTimeout(() => {
      bossSection.classList.remove('unlocking');
      bossSection.classList.add('unlocked');
    }, 1000);
  }

  // Victory screen at 99%
  if (pct >= 99 && !victoryShown) {
    victoryShown = true;
    setTimeout(() => {
      document.getElementById('victory').classList.add('show');
    }, 1000);
  }
}

// ===================== SCROLL HANDLER =====================
function onScroll() {
  const pct = getScrollPercent();

  // Update progress bar width
  progressBar.style.width = pct + '%';

  // Show boss banner at 70% scroll
  if (pct >= 70 && !bossBannerShown) {
    bossBannerShown = true;
    bossBanner.classList.add('show');
    setTimeout(() => bossBanner.classList.remove('show'), 4000);
  }

  checkUnlocks(pct);
}

// ===================== SCROLL EVENT (throttled at 16ms ≈ 60fps) =====================
window.addEventListener('scroll', throttle(onScroll, 16));

// ===================== INITIAL CALLS =====================
updateHUD();
onScroll();