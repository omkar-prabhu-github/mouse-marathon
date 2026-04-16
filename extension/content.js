// content.js
// Injected into all web pages to track mousemove events
console.log('Mouse Marathon content script loaded');

let currentUserId = null;

// Batch tracking
let pendingPixelsToSave = 0;
const SAVE_INTERVAL_MS = 200; // Save every 200ms for fast UI responsiveness
let lastSaveTime = Date.now();

let darkThemeOverlay = null;

function updateDarkThemeOverlay(e) {
    if (darkThemeOverlay) {
        darkThemeOverlay.style.background = `radial-gradient(circle 120px at ${e.clientX}px ${e.clientY}px, transparent 0%, rgba(0,0,0,0.98) 100%)`;
    }
}

document.addEventListener('mousemove', (e) => {
    updateDarkThemeOverlay(e);

    const dx = e.movementX;
    const dy = e.movementY;

    if (dx === 0 && dy === 0) return;

    const distancePixels = Math.sqrt(dx * dx + dy * dy);
    
    if (distancePixels > 0 && isFinite(distancePixels)) {
        pendingPixelsToSave += distancePixels;
    }

    // Batch save every SAVE_INTERVAL_MS
    const now = Date.now();
    if (now - lastSaveTime >= SAVE_INTERVAL_MS && pendingPixelsToSave > 0) {
        // Content Script Change: send a message to the background script
        chrome.runtime.sendMessage({ type: 'ADD_DISTANCE', amount: pendingPixelsToSave });
        pendingPixelsToSave = 0;
        lastSaveTime = now;
    }
});

// Flush any pending pixels immediately when the user switches tabs or hides the window
// Fix Visibility Logic: Remove the logic that sets lastX and lastY to null.
// Clean Up: Remove manual lastX and lastY tracking entirely.
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && pendingPixelsToSave > 0) {
        chrome.runtime.sendMessage({ type: 'ADD_DISTANCE', amount: pendingPixelsToSave });
        pendingPixelsToSave = 0;
        lastSaveTime = Date.now();
    }
});

// Check current domain for tasks
setTimeout(() => {
    const hostname = window.location.hostname;
    
    chrome.runtime.sendMessage({ type: 'CHECK_TASK_VISIT', hostname: hostname }, (response) => {
        if (response && response.success) {
            // Task just completed - Show native alert to guarantee visibility over any site CSS/DOM
            const platform = response.platform;
            const prettyName = platform.split('.')[0];
            const capitalizedName = prettyName.charAt(0).toUpperCase() + prettyName.slice(1);
            
            if (response.batchCompleted) {
                alert(`Task One Complete!\n\nYou visited ${capitalizedName} and unlocked Task Two! Head back to the popup!`);
            } else {
                alert(`Task Progress!\n\nYou visited ${capitalizedName}.\nKeep visiting to complete Task One!`);
            }
        }
    });
}, 1500); // 1.5 second delay to ensure page loads before alert

// Listen for eye contact updates
let hideCursorStyle = null;

function toggleDarkThemeDom(enabled) {
    if (enabled) {
        if (!darkThemeOverlay) {
            darkThemeOverlay = document.createElement('div');
            darkThemeOverlay.style.position = 'fixed';
            darkThemeOverlay.style.top = '0';
            darkThemeOverlay.style.left = '0';
            darkThemeOverlay.style.width = '100vw';
            darkThemeOverlay.style.height = '100vh';
            darkThemeOverlay.style.pointerEvents = 'none';
            darkThemeOverlay.style.zIndex = '2147483647'; // Max z-index
            darkThemeOverlay.style.background = 'rgba(0,0,0,0.98)';
            document.body.appendChild(darkThemeOverlay);
        }
    } else {
        if (darkThemeOverlay) {
            darkThemeOverlay.remove();
            darkThemeOverlay = null;
        }
    }
}

chrome.storage.local.get(['darkTheme'], (result) => {
    toggleDarkThemeDom(!!result.darkTheme);
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'EYE_CONTACT_UPDATE') {
        if (message.eyeContact) {
            // Looking at screen -> hide cursor
            if (!hideCursorStyle) {
                hideCursorStyle = document.createElement('style');
                hideCursorStyle.textContent = '* { cursor: none !important; }';
                document.head.appendChild(hideCursorStyle);
            }
        } else {
            // Not looking -> show cursor
            if (hideCursorStyle) {
                hideCursorStyle.remove();
                hideCursorStyle = null;
            }
        }
    } else if (message.type === 'DARK_THEME_UPDATE') {
        toggleDarkThemeDom(message.darkTheme);
    }
});
    