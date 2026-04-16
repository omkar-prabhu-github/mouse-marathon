# 🏃 Mouse Marathon 🖱️💨

> **🏆 WINNER: 1st Place out of 80 Teams at Stupid Hack 2026**  
> *Conducted by Acharya Institute of Technology, Bengaluru.*

[![Stupid Hack 2026 Winner](https://img.shields.io/badge/Stupid%20Hack%202026-1st%20Place%20Winner%20%F0%9F%8F%86-gold?style=for-the-badge&logo=trophy)](https://github.com)
[![Manifest V3](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-blue?style=for-the-badge&logo=googlechrome)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![Express.js](https://img.shields.io/badge/Backend-Express.js%204.18-lightgrey?style=for-the-badge&logo=express)](https://expressjs.com/)
[![Firebase Firestore](https://img.shields.io/badge/Database-Firebase%20Firestore-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![OpenCV](https://img.shields.io/badge/Vision-OpenCV%20Python-red?style=for-the-badge&logo=opencv)](https://opencv.org/)
[![UI](https://img.shields.io/badge/Theme-Windows%20XP%20Luna-0054E3?style=for-the-badge&logo=windows)](https://en.wikipedia.org/wiki/Windows_XP)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

```
 __  __                         __  __                 _   _                 
|  \/  | ___  _   _ ___  ___   |  \/  | __ _ _ __ __ _| |_| |__   ___  _ __  
| |\/| |/ _ \| | | / __|/ _ \  | |\/| |/ _` | '__/ _` | __| '_ \ / _ \| '_ \ 
| |  | | (_) | |_| \__ \  __/  | |  | | (_| | | | (_| | |_| | | | (_) | | | |
|_|  |_|\___/ \__,_|___/\___|  |_|  |_|\__,_|_|  \__,_|\__|_| |_|\___/|_| |_|
```

---

## 🏆 The Victory at Stupid Hack 2026

**Mouse Marathon** took home the **🥇 1st Place Trophy** at **Stupid Hack 2026**, hosted by **Acharya College of Engineering (Acharya Institute of Technology), Bengaluru**, beating out **80 competing engineering teams**.

### What is a "Stupid Hack"?
Unlike conventional corporate hackathons that demand enterprise SaaS MVPs, AI wrappers, or Web3 marketplaces, a *Stupid Hackathon* celebrates the lost art of programming: **creating software that has absolutely no right to exist, yet is executed with terrifying technical excellence and obsessive over-engineering.**
 
---

**Mouse Marathon** solves this non-existent injustice by:
- Quantifying your digital friction into genuine physical distance.
- Elevating your desktop cursor movements to astronomical proportions by measuring distance in **Light Years (`ly`)**.
- Pitched against 80 teams who built serious tools, Mouse Marathon asked the profound question: *"What if competitive esports required zero skill, caused severe wrist tendonitis, and punished you for having eyesight?"*

The result was an undeniable crowd favorite and the undisputed champion of the hackathon.

---

## ✨ Absurd Core Features

### 🌌 1. Distance in Light Years (ly)
Who measures computer mouse movement in millimeters or pixels? That is pedestrian. **Mouse Marathon** converts screen Euclidean displacement into astronomical distances using the cosmic scalar formula:

$$\text{Distance (ly)} = |\text{Pixels}| \times 2.796 \times 10^{-20}\text{ ly}$$

Your mouse travel is rendered in majestic scientific notation:
```text
4.19 * 10^-16 ly
```
You can now proudly tell your friends that during your 8-hour coding shift, you dragged your mouse one-millionth of the distance between Earth and Proxima Centauri.

---

### 👁️ 2. Hard Mode: Computer Vision Gaze Detection
Tired of games being too easy? Enable **Hard Mode** in the Windows XP control panel.

- Spawns a background Python 3 subprocess running `facedetector.py`.
- Initializes your webcam using hardware DirectShow acceleration (`cv2.CAP_DSHOW`).
- Employs OpenCV's pre-trained **Haar Cascades** for frontal face and dual-eye tracking:
  - `haarcascade_frontalface_default.xml`
  - `haarcascade_eye.xml`
- **The Punishment**:
  - Whenever the computer vision pipeline detects that your eyes are looking at your screen (`EYE_CONTACT: YES` with a 500ms hysteresis buffer):
  ```css
  * { cursor: none !important; }
  ```
  - **Your cursor turns completely invisible!**
  - To see where your mouse cursor is, you must look away from the monitor, use your extreme peripheral vision, or squint like an undercover detective.

---

### 🐶 3. Sanity Level & The "Pug in a Rug" Penalty Box
Your digital existence is frail. The extension monitors your continuous "Sanity Level" (Max: 180 points):

- **The Decay Rate**: While browsing normal websites, your sanity continuously drains at `-1 point per second`.
- **The Impending Doom**: If your sanity drops to `0`, the background service worker triggers the **Penalty Protocol**:
  - Immediately queries your active browser tabs.
  - Forcibly creates or redirects your active tab to `https://puginarug.com` (a website featuring nothing but a pug snugly rolled up into a blanket).
  - Locks browser focus onto the pug.
- **The Sanctuary**: The *only* way to regenerate your sanity is to remain on `puginarug.com`, recharging at `+6 points per second` until your mental health is restored.

---

### 🔦 4. Dark Theme: Claustrophobic Spotlight Horror
Forget standard OLED dark modes. Turning on the **Dark Theme** toggle converts your entire browsing experience into a psychological horror game:

- Injects a full-screen fixed viewport overlay covering $100\text{vw} \times 100\text{vh}$ with maximum z-index (`2147483647`).
- Implements dynamic mouse-tracking CSS radial gradients:
  ```javascript
  overlay.style.background = `radial-gradient(circle 120px at ${e.clientX}px ${e.clientY}px, transparent 0%, rgba(0,0,0,0.98) 100%)`;
  ```
- **The Result**: 98% of your screen is pitch black. You only have a 120-pixel flashlight beam centered on your mouse cursor to read articles, watch videos, or navigate websites.

---

### 🏃‍♂️ 5. The Teleporting Champion Trophy
Mouse Marathon features a 2-minute hackathon countdown clock. If you maintain the **#1 Rank** on the global Firebase leaderboard when the timer hits `00:00`:

1. A glorious golden button appears: **"Claim Winner Reward!"**
2. When your cursor approaches the button to claim your prize:
   ```javascript
   rewardBtn.addEventListener('mouseover', () => {
       const newX = Math.floor(Math.random() * maxX);
       const newY = Math.floor(Math.random() * maxY);
       rewardBtn.style.left = newX + 'px';
       rewardBtn.style.top = newY + 'px';
   });
   ```
3. The button teleports across the XP dialog box instantly, escaping your reach forever.
4. If you give up in despair, you can click **"Don't Want Reward"**, which resets the timer for another 2 minutes of torment.

---

### 🪟 6. Windows XP Luna Design System
Built from scratch in pure Vanilla CSS (no React, no Tailwind, no external UI frameworks):
- Authentic 3-stop Luna blue gradient title bar (`#0A246A` $\to$ `#4A86C8` $\to$ `#0A246A`).
- Authentic minimize, maximize, and crimson close (`#C75050`) buttons with active bevel highlights.
- Recessed inset fieldset group boxes (`#ECE9D8` background with `#B4B4B4` borders).
- Classic Windows system font rendering with `Tahoma, 'Segoe UI', sans-serif`.

---

## 🪜 The 5-Stage Progression Gauntlet

To prevent players from simply gambling their way to victory, Mouse Marathon enforces a rigorous 5-level linear progression system:

```mermaid
graph LR
    L1[Level 1: Task One<br/>Internet Pilgrimage] -->|Domain Visited| L2[Level 2: Task Two<br/>Rigged Dice Roller]
    L2 -->|Exact Sum Hit| L3[Level 3: Task Three<br/>Existential MCQ Quiz]
    L3 -->|Correct Paradox| L4[Level 4: Task Four<br/>Guess The Number]
    L4 -->|Exact Match 0-100| L5[Level 5: Unlocked<br/>The Gambling Zone]
    L5 -->|Wager Distance| L0[Level 0: Cooldown<br/>60s Lockout + Reset]
    L0 -->|Timer Expires| L1
```

### Task 1: The Internet Pilgrimage
- Your extension selects a bizarre site from `websites.txt`:
  - `catgpt.wvd.io` (ChatGPT, but it only replies in "Meow")
  - `longdogechallenge.com` (Endless scrolling wow)
  - `papertoilet.com` (Unrolling virtual toilet paper)
  - `pointerpointer.com` (Photos of people pointing at your cursor)
- Content scripts detect domain visits via `window.location.hostname` and fire native browser alerts:
  > *"Task One Complete! You visited Catgpt and unlocked Task Two! Head back to the popup!"*

### Task 2: Rigged Dice Roller
- The system generates a random **Target Sum** between $6$ and $15$.
- You must roll three 6-sided dice simultaneously until the sum of all three dice matches the exact target value.
- Probability of failure is high, testing your stubborn dedication.

### Task 3: Existential MCQ Quiz
Presents philosophical paradoxes with absurd multiple-choice options:
- *"Why is it called a 'building' if it's already built?"*
  - A) Because it was once being built
  - B) Because English refuses to move on
  - C) Because grammar took a day off
  - **D) Because the name forgot to update after construction** *(Correct)*
- *"Why is transportation on land called 'shipment' and by water called 'cargo'?"*
- *"Why is a boxing 'ring' a square?"*

### Task 4: Guess the Secret Number
- The popup picks a secret pseudorandom integer between $0$ and $100$.
- Interactive binary feedback (`"Too high, try lower"`, `"Too low, try higher"`) until you nail the exact number.

### Level 5: The Gambling Zone
The ultimate temptation for desperate runners:
- Clicking the Gambling Zone executes a random swing of **$\pm 10,000\text{ px}$ to $\pm 100,000\text{ px}$** ($\approx \pm 2.8 \times 10^{-15}\text{ ly}$).
- Floating retro green (`+`) or red (`-`) combat-text animations erupt from the button.
- **The Catch**: Regardless of whether you win or lose, your level resets to **Level 0 (Cooldown)** for 60 seconds, and Task One is randomized again!

---

## 🏛️ System Architecture

Mouse Marathon uses a distributed hybrid architecture connecting the client browser, native OS processes, and a cloud database:

```
+-----------------------------------------------------------------------------+
|                            GOOGLE CHROME CLIENT                             |
|                                                                             |
|  +---------------------------+          +--------------------------------+  |
|  |     Content Script        |          |       Windows XP Popup UI      |  |
|  | (mousemove batching 200ms)|          | (Live Leaderboard, Sanity Bar, |  |
|  | (Horror Dark Spotlight)   |          |  Tasks 1-4, Gambling Zone)     |  |
|  +-------------+-------------+          +---------------+----------------+  |
|                |                                        |                   |
|                | chrome.runtime.sendMessage             |                   |
|                v                                        v                   |
|  +-----------------------------------------------------------------------+  |
|  |                     Background Service Worker                         |  |
|  |   - Atomic storage accumulator (totalDistancePixels)                  |  |
|  |   - Sanity decay / recharge engine (tabs.query, tabs.create)          |  |
|  |   - 1-second auto-sync interval to Node.js Backend                    |  |
|  |   - 500ms eye-tracking polling loop                                   |  |
|  +-----------------------------------+-----------------------------------+  |
+--------------------------------------|--------------------------------------+
                                       | HTTP REST API (port 3000)
                                       v
+-----------------------------------------------------------------------------+
|                          NODE.JS EXPRESS BACKEND                            |
|                                                                             |
|  +---------------------------+          +--------------------------------+  |
|  |      REST Endpoints       |          |      Child Process Manager     |  |
|  | POST /update-distance     |          | Spawns: python facedetector.py |  |
|  | GET  /leaderboard         |          | Reads:  stdout ("YES" / "NO")  |  |
|  | POST /hard-mode           |          | Kills:  SIGTERM on toggle off  |  |
|  | GET  /eye-status          |          +---------------+----------------+  |
|  +-------------+-------------+                          |                   |
+----------------|----------------------------------------|-------------------+
                 |                                        |
                 v                                        v
+----------------------------------+    +-------------------------------------+
|     FIREBASE CLOUD FIRESTORE     |    |        OPENCV COMPUTER VISION       |
|                                  |    |                                     |
|  Collection: 'leaderboard'       |    |  Webcam: cv2.VideoCapture(0)        |
|  Doc ID: userId (UUIDv4)         |    |  Classifier: Haar Face & Eyes       |
|  Fields: totalDistance, timestamp|    |  Output: Real-time gaze stdout pipe |
+----------------------------------+    +-------------------------------------+
```

---

## 📂 Project Structure

```text
mouse-marathon/
├── .gitignore                     # Git ignore rules for node_modules & keys
├── LICENSE                        # Official MIT License
├── README.md                      # Comprehensive project documentation
├── facedetector.py                # Standalone root OpenCV face & eye tracker
│
├── extension/                     # Google Chrome Extension (Manifest V3)
│   ├── manifest.json              # Extension metadata & permission declarations
│   ├── background.js              # Background service worker (state, sync & health)
│   ├── content.js                 # Injected script (mousemove physics & spotlight)
│   ├── popup.html                 # Windows XP Luna interface DOM structure
│   ├── popup.js                   # XP popup logic, task controllers & audio-visuals
│   ├── popup.css                  # Hand-crafted pure CSS Windows XP styling
│   └── websites.txt               # Seed list of absurd websites for Task One
│
└── server/                        # Node.js Express & Computer Vision Backend
    ├── package.json               # Backend dependencies & npm scripts
    ├── package-lock.json          # Locked dependency graph
    ├── server.js                  # Express API server & process orchestrator
    ├── facedetector.py            # Server-side headless/windowed OpenCV vision script
    └── serviceAccountKey.json     # Firebase Admin SDK credentials (private)
```

---

## 🚀 Installation & Setup

Follow these instructions to run Mouse Marathon locally on your machine.

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **Python**: v3.9 or higher with `pip`
- **Webcam**: Any built-in or USB webcam (for Hard Mode gaze detection)
- **Browser**: Google Chrome, Brave, or any Chromium-based browser supporting Manifest V3

---

### 1. Clone Repository
```bash
git clone https://github.com/omkar-prabhu-github/mouse-marathon.git
cd mouse-marathon
```

---

### 2. Setup Python & OpenCV
Ensure Python and OpenCV are installed for the Computer Vision gaze detection:

```bash
# Verify python installation
python --version

# Install OpenCV (headless or standard)
pip install opencv-python
```

*Note: On Windows, `cv2.CAP_DSHOW` is used for near-instant webcam startup.*

---

### 3. Configure & Start Express Backend
Navigate to the `server/` directory and install the Node.js dependencies:

```bash
cd server
npm install
```

#### Firebase Configuration:
Ensure your `serviceAccountKey.json` is present in `server/serviceAccountKey.json`. If you are setting up your own Firebase project:
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Create a Firestore Database in production or test mode.
3. Go to **Project Settings** > **Service Accounts** > **Generate new private key**.
4. Save the downloaded `.json` file as `server/serviceAccountKey.json`.

#### Start the Server:
```bash
npm start
```
You will see:
```text
🏃 Mouse Marathon Server running on http://localhost:3000
Connected to Firebase Firestore for persistent global leaderboard.
```

---

### 4. Install Chrome Extension
1. Open Google Chrome.
2. Navigate to `chrome://extensions/` in your address bar.
3. Toggle on **Developer mode** in the top-right corner.
4. Click the **Load unpacked** button in the top-left corner.
5. Select the `extension/` directory from this repository:
   ```text
   C:\projects\mouse-marathon\extension
   ```
6. The **Mouse Marathon** icon will appear in your Chrome toolbar!
7. Pin the extension to your toolbar for easy access.

---

## 🔌 API & IPC Specification

The Express backend exposes REST endpoints to coordinate game state between extension instances and the native OpenCV engine:

### 1. `POST /update-distance`
Synchronizes the user's absolute total distance to Firestore.
- **Request Body**:
  ```json
  {
    "userId": "d748f2b8-932d-4521-8ec2-36c1e556dfbe",
    "totalDistance": 142058.42
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "success": true,
    "totalDistance": 142058.42
  }
  ```

### 2. `GET /leaderboard`
Fetches the top 10 runners worldwide ordered by total distance descending.
- **Response**: `200 OK`
  ```json
  [
    { "userId": "d748f2b8-932d-4521-8ec2-36c1e556dfbe", "totalDistance": 142058.42 },
    { "userId": "3c89b21a-110f-48e2-b91c-7832ef8910aa", "totalDistance": 98512.10 }
  ]
  ```

### 3. `POST /hard-mode`
Toggles the background Python OpenCV face/eye tracking process.
- **Request Body**:
  ```json
  { "enabled": true }
  ```
- **Behavior**: Spawns `python ../facedetector.py` and streams `stdout`. On `enabled: false`, sends `SIGTERM` to kill the subprocess.

### 4. `GET /eye-status`
Returns the instantaneous gaze state determined by OpenCV.
- **Response**: `200 OK`
  ```json
  { "eyeContact": true }
  ```

---

## 🎮 Runner's Survival Guide

1. **Keep Moving**: Any standard web browsing generates movement. Circle your cursor vigorously while reading documentation or watching videos.
2. **Watch the Sanity Bar**: Do not let your Sanity meter drop below 20%. When the bar turns red, immediately open or switch to `https://puginarug.com` to recharge.
3. **Master Peripheral Vision**: If playing in Hard Mode, tilt your head slightly or look at your keyboard. As long as your pupils aren't aimed at the webcam, your cursor stays visible.
4. **Conquer the Gauntlet Quickly**:
   - Complete Task 1 by visiting the target site.
   - Spam the dice roller until the sum matches.
   - Answer the MCQ paradox question with the most illogical answer.
   - Binary search Task 4 ($50 \to 75 \to \dots$).
5. **Gamble Responsibly**: The Gambling Zone can catapult you into 1st place with $+100,000\text{ px}$, but a bad roll can erase your life's work.

---

## ⚡ Technical Highlights & Challenges Overcome

### 1. High-Frequency Event Debouncing & Batching
Listening to raw `document.addEventListener('mousemove')` can fire up to 250 times per second per monitor refresh rate. Directly updating Chrome Storage on every event would crash the extension:
- **Solution**: Implemented an in-memory accumulator `pendingPixelsToSave`. Distance is flushed via `chrome.runtime.sendMessage` every `200ms` or synchronously on `visibilitychange` (tab switch/window minimize).

### 2. Multi-Tab Atomic Concurrency
If a runner has 30 browser tabs open, 30 content scripts fire events concurrently. If content scripts read-modify-write storage individually, race conditions overwrite distance data:
- **Solution**: Content scripts never touch `totalDistancePixels` directly. They only dispatch delta messages (`ADD_DISTANCE`). The centralized background service worker manages atomic serial updates.

### 3. Absolute Total Synchronization vs Delta Loss
Over spotty WiFi connections, network requests can fail. If a client transmits relative deltas ($\Delta d$), a dropped packet permanently loses distance:
- **Solution**: The extension sends its **absolute lifetime total** to the server every second. If requests fail, the next successful ping automatically restores true state.

### 4. Python-Node.js Subprocess IPC Stability
Node's `child_process.spawn` must reliably stream standard output without buffering delays:
- **Solution**: Python prints with `flush=True` at 30 FPS. The Node backend parses standard output chunks with keyword discrimination (`'yes'`, `'detected'`, `'no'`, `'none'`) and provides smooth 500ms polling to the client.

---

## 📜 License

This project is licensed under the **MIT License**. You are free to use, modify, distribute, and over-engineer this software for your own hackathons or amusement.

```text
MIT License

Copyright (c) 2026 Mouse Marathon Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<p align="center">
  <b>Built with ☕, sleeplessness, and pure absurdity in Bengaluru.</b><br>
  <i>May your mouse travel millions of light years.</i>
</p>
