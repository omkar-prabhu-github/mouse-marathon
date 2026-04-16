// background.js
// Periodically syncs the absolute total distance from local storage to the backend server

const API_SERVER_URL = "http://localhost:3000";

let eyeTrackingInterval = null;

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local') {
        if (changes.hardMode) {
            toggleHardMode(changes.hardMode.newValue);
        }
        if (changes.darkTheme) {
            chrome.tabs.query({}, (tabs) => {
                for (let tab of tabs) {
                    chrome.tabs.sendMessage(tab.id, { type: 'DARK_THEME_UPDATE', darkTheme: changes.darkTheme.newValue }).catch(() => {});
                }
            });
        }
    }
});

chrome.storage.local.get(['hardMode'], (result) => {
    if (result.hardMode) {
        toggleHardMode(true);
    }
});

async function toggleHardMode(enabled) {
    try {
        await fetch(`${API_SERVER_URL}/hard-mode`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ enabled })
        });
        if (enabled) {
            if (!eyeTrackingInterval) {
                eyeTrackingInterval = setInterval(pollEyeStatus, 500);
            }
        } else {
            if (eyeTrackingInterval) {
                clearInterval(eyeTrackingInterval);
                eyeTrackingInterval = null;
            }
            // Ask all tabs to show cursor when disabled
            chrome.tabs.query({}, (tabs) => {
                for (let tab of tabs) {
                    chrome.tabs.sendMessage(tab.id, { type: 'EYE_CONTACT_UPDATE', eyeContact: false }).catch(() => {});
                }
            });
        }
    } catch(e) {
        console.error("Failed to toggle hard mode on server", e);
    }
}

async function pollEyeStatus() {
    try {
        const response = await fetch(`${API_SERVER_URL}/eye-status`);
        const data = await response.json();
        chrome.tabs.query({}, (tabs) => {
            for (let tab of tabs) {
                chrome.tabs.sendMessage(tab.id, { type: 'EYE_CONTACT_UPDATE', eyeContact: data.eyeContact }).catch(() => {});
            }
        });
    } catch(e) {
        // ignore fetch failures if server isn't up
    }
}

async function generateNewTasks() {
    try {
        const response = await fetch(chrome.runtime.getURL('websites.txt'));
        const text = await response.text();
        const allSites = text.split(/\r?\n/).map(s => s.trim()).filter(s => s.length > 0);
        
        const shuffled = allSites.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 1);
        
        let tasksCompleted = {};
        selected.forEach(site => {
            tasksCompleted[site] = false;
        });
        
        await chrome.storage.local.set({ tasksCompleted });
        console.log("New tasks generated:", tasksCompleted);
    } catch (e) {
        console.error("Failed to generate new tasks", e);
    }
}

chrome.runtime.onInstalled.addListener(() => {
    // Generate an anonymous user ID on first install and save to storage
    chrome.storage.local.get(['userId', 'tasksCompleted'], (result) => {
        if (!result.userId) {
            chrome.storage.local.set({ userId: crypto.randomUUID() });
            console.log("Mouse Marathon Installed. Anonymous UUID generated.");
        }
        if (!result.hackathonEndTime) {
            // Set end time to exactly 2 minutes from now
            chrome.storage.local.set({ hackathonEndTime: Date.now() + 120 * 1000 });
        }
        if (!result.tasksCompleted || Object.keys(result.tasksCompleted).length !== 1) {
            generateNewTasks();
        }
        if (result.healthLevel === undefined) {
            chrome.storage.local.set({ healthLevel: 180 });
        }
    });
});

// Centralized message listener to handle distance updates from all content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'ADD_DISTANCE' && message.amount !== 0) {
        // Atomic update in the background script to prevent multi-tab race conditions
        chrome.storage.local.get(['totalDistancePixels'], (result) => {
            const currentTotal = result.totalDistancePixels || 0;
            chrome.storage.local.set({
                totalDistancePixels: Math.max(0, currentTotal + message.amount)
            });
        });
    }

    if (message.type === 'RESET_TASK_ONE') {
        generateNewTasks();
        return;
    }

    if (message.type === 'CHECK_TASK_VISIT') {
        const hostname = message.hostname;
        chrome.storage.local.get(['tasksCompleted', 'totalDistancePixels'], async (result) => {
            let tasksCompleted = result.tasksCompleted || {};
            
            let matchedTask = null;
            for (let task of Object.keys(tasksCompleted)) {
                if (hostname.includes(task) && !tasksCompleted[task]) {
                    matchedTask = task;
                    break;
                }
            }

            if (matchedTask) {
                tasksCompleted[matchedTask] = true;
                const allComplete = Object.values(tasksCompleted).every(status => status === true);
                
                let updates = { tasksCompleted: tasksCompleted };
                if (allComplete) {
                    updates.currentLevel = 2; // Unlock Task 2
                }
                
                await chrome.storage.local.set(updates);
                
                sendResponse({ success: true, platform: matchedTask, batchCompleted: allComplete });
            } else {
                sendResponse({ success: false });
            }
        });
        return true; // Keep message channel open for async response
    }
});

// Sync every 1 second — sends the absolute total so lost batches auto-correct
setInterval(syncDistanceToServer, 1000);

async function syncDistanceToServer() {
    chrome.storage.local.get(['userId', 'totalDistancePixels'], async (result) => {
        const userId = result.userId;
        const totalDistance = result.totalDistancePixels || 0;

        if (!userId || totalDistance <= 0) {
            return;
        }

        try {
            const response = await fetch(`${API_SERVER_URL}/update-distance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, totalDistance })
            });

            if (response.ok) {
                console.log(`Synced total ${Math.round(totalDistance)} px to server.`);
            }
        } catch (error) {
            // Server offline — will retry next interval, no data lost since we send absolute total
            console.error("Failed to sync to Mouse Marathon server:", error.message);
        }
    });
}

// === HEALTH AND PENALTY MECHANIC ===
let currentHealth = 180;
const MAX_HEALTH = 180;
const RECHARGE_RATE = 6;
const DECAY_RATE = 1;
let isOpeningPenalty = false;

// Attempt to restore health from cache
chrome.storage.local.get(['healthLevel'], (res) => {
    if (res.healthLevel !== undefined) {
        currentHealth = res.healthLevel;
    }
});

setInterval(updateHealthTick, 1000);

function updateHealthTick() {
    chrome.tabs.query({ active: true }, (tabs) => {
        let isRecharging = false;
        if (tabs && tabs.length > 0) {
            for (let tab of tabs) {
                if ((tab.url || "").includes("puginarug.com")) {
                    isRecharging = true;
                    break;
                }
            }
        }
        
        let oldHealth = currentHealth;
        
        if (isRecharging) {
            currentHealth = Math.min(MAX_HEALTH, currentHealth + RECHARGE_RATE);
            isOpeningPenalty = false;
        } else {
            currentHealth = Math.max(0, currentHealth - DECAY_RATE);
        }
        
        if (oldHealth !== currentHealth) {
            chrome.storage.local.set({ healthLevel: currentHealth });
        }
        
        if (currentHealth <= 0 && !isOpeningPenalty) {
            isOpeningPenalty = true;
            chrome.tabs.query({ url: "*://*.puginarug.com/*" }, (existingTabs) => {
                if (existingTabs.length > 0) {
                    chrome.tabs.update(existingTabs[0].id, { active: true });
                    chrome.windows.update(existingTabs[0].windowId, { focused: true });
                } else {
                    chrome.tabs.create({ url: "https://puginarug.com" });
                }
            });
        }
    });
}
   