// popup.js
// Fetches local distance and global leaderboard, then updates the UI

document.addEventListener('DOMContentLoaded', () => {
    const leaderboardList = document.getElementById('leaderboardList');
    
    function formatLY(pixels) {
        if (!pixels || pixels === 0) return "0.00 * 10^0 ly";
        const ly = Math.abs(pixels) * 2.796e-20;
        return ly.toExponential(2).replace('e', ' * 10^').replace('+', '') + ' ly';
    }
    
    let isWinner = false;
    let countdownInterval;

    function updateCountdown() {
        chrome.storage.local.get(['hackathonEndTime', 'currentLevel', 'taskOneUnlockTime'], (result) => {
            const endTime = result.hackathonEndTime;
            // Cooldown logic
            if (result.currentLevel === 0 && result.taskOneUnlockTime) {
                const timeLeft = result.taskOneUnlockTime - Date.now();
                if (timeLeft <= 0) {
                    chrome.storage.local.set({ currentLevel: 1, taskOneUnlockTime: null });
                } else {
                    const secs = Math.ceil(timeLeft / 1000);
                    const taskBtn1 = document.getElementById('tasksBtn');
                    if (taskBtn1) {
                        taskBtn1.innerHTML = `<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">⏳</span><br>Cooldown: ${secs}s`;
                    }
                }
            }

            if (!endTime) return;

            const now = Date.now();
            const timeLeft = endTime - now;

            const countdownText = document.getElementById('countdownText');
            const rewardBtn = document.getElementById('rewardBtn');

            if (timeLeft <= 0) {
                if (countdownText) countdownText.textContent = "00:00";
                
                // Show reward button only for the #1 spot
                const declineBtn = document.getElementById('declineRewardBtn');
                if (isWinner && rewardBtn) {
                    rewardBtn.style.display = 'block';
                    if (declineBtn) declineBtn.style.display = 'block';
                    // Stop polling once reward is shown
                    if (countdownInterval) clearInterval(countdownInterval);
                }
            } else {
                const minutes = Math.floor(timeLeft / 60000);
                const seconds = Math.floor((timeLeft % 60000) / 1000);
                if (countdownText) {
                    countdownText.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                }
                if (rewardBtn) rewardBtn.style.display = 'none';
                const declineBtn = document.getElementById('declineRewardBtn');
                if (declineBtn) declineBtn.style.display = 'none';
            }
        });
    }

    countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    // Sanity / Health Bar
    function updateHealthUI() {
        chrome.storage.local.get(['healthLevel'], (res) => {
            const healthFill = document.getElementById('healthFill');
            if (healthFill && res.healthLevel !== undefined) {
                const perc = Math.max(0, Math.min(100, (res.healthLevel / 180) * 100));
                healthFill.style.width = `${perc}%`;
                
                if (perc <= 25) {
                    healthFill.style.background = 'linear-gradient(180deg, #C75050 0%, #B33636 40%, #8C1A1A 100%)'; // Red
                } else if (perc <= 60) {
                    healthFill.style.background = 'linear-gradient(180deg, #FFD700 0%, #DAA520 40%, #B8860B 100%)'; // Yellow
                } else {
                    healthFill.style.background = 'linear-gradient(180deg, #50C750 0%, #36B336 40%, #1A8C1A 100%)'; // Green // Green
                }
            }
        });
    }

    setInterval(updateHealthUI, 1000);
    updateHealthUI();

    // Teleporting reward button - runs away from mouse!
    const rewardBtnEl = document.getElementById('rewardBtn');
    if (rewardBtnEl) {
        rewardBtnEl.addEventListener('mouseover', () => {
            const popupBody = document.querySelector('.xp-body');
            if (!popupBody) return;
            const bodyRect = popupBody.getBoundingClientRect();
            const btnWidth = rewardBtnEl.offsetWidth;
            const btnHeight = rewardBtnEl.offsetHeight;
            const maxX = bodyRect.width - btnWidth - 10;
            const maxY = bodyRect.height - btnHeight - 10;
            const newX = Math.floor(Math.random() * Math.max(maxX, 50));
            const newY = Math.floor(Math.random() * Math.max(maxY, 50)) + 20;
            rewardBtnEl.style.left = newX + 'px';
            rewardBtnEl.style.top = newY + 'px';
        });

        rewardBtnEl.addEventListener('click', () => {
            alert("You are the ultimate Mouse Marathon Champion!");
        });
    }

    // Decline reward button - hides reward and restarts timer
    const declineRewardBtn = document.getElementById('declineRewardBtn');
    if (declineRewardBtn) {
        declineRewardBtn.addEventListener('click', () => {
            const rewardBtn = document.getElementById('rewardBtn');
            if (rewardBtn) rewardBtn.style.display = 'none';
            declineRewardBtn.style.display = 'none';
            
            // Reset the timer
            const newEndTime = Date.now() + 120 * 1000;
            chrome.storage.local.set({ hackathonEndTime: newEndTime });
            countdownInterval = setInterval(updateCountdown, 1000);
            updateCountdown();
        });
    }

    const randomizeBtn = document.getElementById('randomizeBtn');
    const tasksBtn = document.getElementById('tasksBtn');
    const tasksPanel = document.getElementById('tasksPanel');
    const tasksList = document.getElementById('tasksList');
    const closeBtn = document.getElementById('closeBtn');

    // Close button closes the popup
    if (closeBtn) {
        closeBtn.addEventListener('click', () => window.close());
    }

    // Toggle tasks panel
    if (tasksBtn && tasksPanel) {
        tasksBtn.addEventListener('click', () => {
            if (tasksBtn.disabled) return;
            tasksPanel.style.display = tasksPanel.style.display === 'none' ? 'block' : 'none';
        });
    }

    const hardModeToggle = document.getElementById('hardModeToggle');
    if (hardModeToggle) {
        chrome.storage.local.get(['hardMode'], (result) => {
            hardModeToggle.checked = !!result.hardMode;
        });
        hardModeToggle.addEventListener('change', (e) => {
            chrome.storage.local.set({ hardMode: e.target.checked });
        });
    }

    const darkThemeToggle = document.getElementById('darkThemeToggle');
    if (darkThemeToggle) {
        chrome.storage.local.get(['darkTheme'], (result) => {
            darkThemeToggle.checked = !!result.darkTheme;
        });
        darkThemeToggle.addEventListener('change', (e) => {
            chrome.storage.local.set({ darkTheme: e.target.checked });
        });
    }

    // Task 2: Dice Roller
    const taskTwoBtn = document.getElementById('taskTwoBtn');
    const taskTwoPanel = document.getElementById('taskTwoPanel');
    const targetSumDisplay = document.getElementById('targetSumDisplay');
    const rollDiceBtn = document.getElementById('rollDiceBtn');
    const die1 = document.getElementById('die1');
    const die2 = document.getElementById('die2');
    const die3 = document.getElementById('die3');
    const rollResult = document.getElementById('rollResult');

    let currentTargetSum = 10;

    if (taskTwoBtn && taskTwoPanel) {
        taskTwoBtn.addEventListener('click', () => {
            if (taskTwoBtn.disabled) return;
            taskTwoPanel.style.display = taskTwoPanel.style.display === 'none' ? 'block' : 'none';
        });
    }

    function generateNewTargetSum() {
        const min = 6;
        const max = 15;
        currentTargetSum = Math.floor(Math.random() * (max - min + 1)) + min;
        chrome.storage.local.set({ targetSum: currentTargetSum });
        if (targetSumDisplay) targetSumDisplay.textContent = currentTargetSum;
    }

    if (targetSumDisplay) {
        chrome.storage.local.get(['targetSum'], (result) => {
            if (result.targetSum) {
                currentTargetSum = result.targetSum;
                targetSumDisplay.textContent = currentTargetSum;
            } else {
                generateNewTargetSum();
            }
        });
    }

    if (rollDiceBtn) {
        rollDiceBtn.addEventListener('click', () => {
            const d1 = Math.floor(Math.random() * 6) + 1;
            const d2 = Math.floor(Math.random() * 6) + 1;
            const d3 = Math.floor(Math.random() * 6) + 1;
            
            die1.textContent = d1;
            die2.textContent = d2;
            die3.textContent = d3;
            
            const sum = d1 + d2 + d3;
            rollResult.style.display = 'block';
            rollResult.textContent = `Rolled: ${sum}`;
            
            if (sum === currentTargetSum) {
                rollResult.style.color = '#006600';
                rollResult.textContent = `Rolled: ${sum} - Level Up!`;
                
                chrome.storage.local.set({ currentLevel: 3 });
                
                setTimeout(() => {
                    alert(`Congrats! You rolled the sum of ${sum}!\n\nTask Two is complete! Task Three is now unlocked.`);
                    generateNewTargetSum();
                    rollResult.style.display = 'none';
                    die1.textContent = '1';
                    die2.textContent = '1';
                    die3.textContent = '1';
                }, 50);
            } else {
                rollResult.style.color = '#CC0000';
            }
        });
    }

    // Task 3: MCQ Quiz
    const taskThreeBtn = document.getElementById('taskThreeBtn');
    const taskThreePanel = document.getElementById('taskThreePanel');
    const mcqQuestion = document.getElementById('mcqQuestion');
    const mcqOptions = document.getElementById('mcqOptions');
    const mcqResult = document.getElementById('mcqResult');

    const mcqQuestions = [
        {
            q: 'Why is it called a "building" if it\'s already built?',
            options: [
                'Because it was once being built',
                'Because English refuses to move on',
                'Because grammar took a day off',
                'Because the name forgot to update after construction'
            ],
            answer: 3
        },
        {
            q: 'Why is transportation on land called "shipment" and by water called "cargo"?',
            options: [
                'Because it sounds right, so we kept it',
                'Because Ship and Car exchanged their names',
                'Because logic left the chat early',
                'Because someone mixed them up and nobody questioned it'
            ],
            answer: 2
        },
        {
            q: 'Why is a boxing "ring" a square?',
            options: [
                'Circle couldn\'t defend itself',
                'Geometry said "not my problem" and walked out',
                'Circle got knocked out in round one',
                'Because geometry gave up'
            ],
            answer: 2
        },
        {
            q: 'Why is "common sense" so uncommon?',
            options: [
                'It\'s free, so it became worthless',
                'It went extinct with dinosaurs',
                'Everyone owns but nobody uses, like a gym membership',
                'It\'s just one of life\'s great paradoxes'
            ],
            answer: 1
        }
    ];

    let currentMcqIndex = -1;

    function loadRandomMcq() {
        currentMcqIndex = Math.floor(Math.random() * mcqQuestions.length);
        const q = mcqQuestions[currentMcqIndex];
        if (mcqQuestion) mcqQuestion.textContent = q.q;
        if (mcqOptions) {
            mcqOptions.innerHTML = '';
            q.options.forEach((opt, i) => {
                const btn = document.createElement('button');
                btn.className = 'btn';
                btn.style.fontSize = '11px';
                btn.style.textAlign = 'left';
                btn.style.padding = '4px 8px';
                btn.textContent = `${String.fromCharCode(65 + i)}) ${opt}`;
                btn.addEventListener('click', () => handleMcqAnswer(i));
                mcqOptions.appendChild(btn);
            });
        }
        if (mcqResult) mcqResult.style.display = 'none';
    }

    function handleMcqAnswer(selected) {
        const q = mcqQuestions[currentMcqIndex];
        if (selected === q.answer) {
            if (mcqResult) {
                mcqResult.style.display = 'block';
                mcqResult.style.color = '#006600';
                mcqResult.textContent = 'Correct! Task Three complete!';
            }
            chrome.storage.local.set({ currentLevel: 4 });
            setTimeout(() => {
                alert('You got it right!\n\nTask Three is complete! Task 4 is now unlocked.');
                if (mcqResult) mcqResult.style.display = 'none';
            }, 50);
        } else {
            if (mcqResult) {
                mcqResult.style.display = 'block';
                mcqResult.style.color = '#CC0000';
                mcqResult.textContent = 'Wrong! Try again...';
            }
            setTimeout(() => loadRandomMcq(), 1000);
        }
    }

    if (taskThreeBtn && taskThreePanel) {
        taskThreeBtn.addEventListener('click', () => {
            if (taskThreeBtn.disabled) return;
            taskThreePanel.style.display = taskThreePanel.style.display === 'none' ? 'block' : 'none';
            if (taskThreePanel.style.display === 'block' && currentMcqIndex === -1) {
                loadRandomMcq();
            }
        });
    }

    // Task 4: Guess the Number
    const taskFourBtn = document.getElementById('taskFourBtn');
    const taskFourPanel = document.getElementById('taskFourPanel');
    const guessInput = document.getElementById('guessInput');
    const guessResult = document.getElementById('guessResult');

    let secretNum = 50;

    if (taskFourBtn && taskFourPanel) {
        taskFourBtn.addEventListener('click', () => {
            if (taskFourBtn.disabled) return;
            taskFourPanel.style.display = taskFourPanel.style.display === 'none' ? 'block' : 'none';
            if (taskFourPanel.style.display === 'block' && guessInput) {
                guessInput.focus();
            }
        });

        chrome.storage.local.get(['taskFourSecret'], (result) => {
            if (result.taskFourSecret !== undefined) {
                secretNum = result.taskFourSecret;
            } else {
                generateNewSecretNum();
            }
        });
    }

    function generateNewSecretNum() {
        secretNum = Math.floor(Math.random() * 101); // 0 to 100
        chrome.storage.local.set({ taskFourSecret: secretNum });
        if (guessInput) guessInput.value = '';
        if (guessResult) guessResult.style.display = 'none';
    }

    if (guessInput && guessResult) {
        function handleGuess() {
            const guess = parseInt(guessInput.value, 10);
            if (isNaN(guess)) return;

            guessResult.style.display = 'block';

            if (guess === secretNum) {
                guessResult.style.color = '#006600';
                guessResult.textContent = `Correct! It was ${secretNum}.`;
                
                // Advance to Level 5
                chrome.storage.local.set({ currentLevel: 5 });
                
                setTimeout(() => {
                    alert(`Amazing! You guessed exactly ${secretNum}!\n\nTask Four is complete! The Gambling Zone is now unlocked!`);
                    guessResult.style.display = 'none';
                    guessInput.value = '';
                    generateNewSecretNum();
                }, 50);
            } else if (guess < secretNum) {
                guessResult.style.color = '#CC0000';
                guessResult.textContent = `${guess} is too low, try higher.`;
            } else {
                guessResult.style.color = '#CC0000';
                guessResult.textContent = `${guess} is too high, try lower.`;
            }
            guessInput.value = '';
            guessInput.focus();
        }

        guessInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleGuess();
        });
    }

    function updateTasksUI(tasksCompleted) {
        if (!tasksCompleted) return;
        
        tasksList.innerHTML = '';
        Object.keys(tasksCompleted).forEach(task => {
            const isCompleted = tasksCompleted[task];
            const li = document.createElement('li');
            li.style.padding = '5px 0';
            
            // Extract nice name e.g. "wikipedia.org" -> "Wikipedia"
            const prettyName = task.split('.')[0];
            const capitalizedName = prettyName.charAt(0).toUpperCase() + prettyName.slice(1);
            
            if (isCompleted) {
                li.innerHTML = `Visit ${capitalizedName}`;
                li.style.textDecoration = 'none';
                li.style.color = '#006600';
                li.style.fontWeight = 'bold';
            } else {
                li.innerHTML = `Visit ${capitalizedName}`;
                li.style.color = '#CC0000';
                li.style.fontWeight = 'bold';
                li.style.textDecoration = 'none';
            }
            tasksList.appendChild(li);
        });
    }

    let currentUserId = null;

    // 1. Display Local Distance & Level Immediately
    chrome.storage.local.get(['totalDistancePixels', 'userId', 'tasksCompleted', 'currentLevel'], (result) => {
        currentUserId = result.userId;
        
        // Initialize level UI properly on open
        updateLevelUI(result.currentLevel !== undefined ? result.currentLevel : 1);
        
        updateTasksUI(result.tasksCompleted);
        const total = result.totalDistancePixels || 0;
        distanceDisplay.textContent = formatLY(total);
        
        // 2. Fetch Leaderboard immediately
        fetchLeaderboard(result.userId);
    });

    // 3. Listen for live updates in background if user is moving mouse with popup open
    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName === 'local') {
            if (changes.currentLevel) {
                updateLevelUI(changes.currentLevel.newValue);
            }
            if (changes.tasksCompleted) {
                updateTasksUI(changes.tasksCompleted.newValue);
            }
            if (changes.totalDistancePixels) {
                distanceDisplay.textContent = formatLY(changes.totalDistancePixels.newValue);
                // Live update leaderboard when local distance changes
                if (currentUserId) {
                    fetchLeaderboard(currentUserId);
                }
            }
        }
    });

    // 4. Poll leaderboard periodically to catch updates from other players
    setInterval(() => {
        if (currentUserId) {
            fetchLeaderboard(currentUserId);
        }
    }, 2000);

    if (randomizeBtn) {
        randomizeBtn.addEventListener('click', (e) => {
            if (randomizeBtn.disabled) return;
            
            const amount = Math.floor(Math.random() * 90001) + 10000;
            const change = Math.random() < 0.5 ? amount : -amount;
            
            chrome.runtime.sendMessage({ type: 'ADD_DISTANCE', amount: change });
            
            const nextUnlock = Date.now() + 60 * 1000;
            chrome.storage.local.set({ currentLevel: 0, taskOneUnlockTime: nextUnlock });
            chrome.runtime.sendMessage({ type: 'RESET_TASK_ONE' });
            
            randomizeBtn.textContent = change > 0 ? `+${formatLY(change)}!` : `-${formatLY(change)}!`;

            // Button animation class
            randomizeBtn.classList.remove('surprise-anim');
            void randomizeBtn.offsetWidth; // trigger reflow
            randomizeBtn.classList.add('surprise-anim');

            // Floating text animation
            const rect = randomizeBtn.getBoundingClientRect();
            const floatingText = document.createElement('div');
            floatingText.className = `floating-text ${change > 0 ? 'positive' : 'negative'}`;
            floatingText.textContent = change > 0 ? `+${formatLY(change)}` : `-${formatLY(change)}`;
            
            // Position near the click
            const startX = e.clientX || rect.left + rect.width / 2;
            const startY = e.clientY || rect.top;
            
            floatingText.style.left = `${startX - 30}px`;
            floatingText.style.top = `${startY - 10}px`;
            
            document.body.appendChild(floatingText);
            
            setTimeout(() => {
                if (floatingText.parentNode) {
                    floatingText.parentNode.removeChild(floatingText);
                }
            }, 1000);

            setTimeout(() => {
                randomizeBtn.classList.remove('surprise-anim');
                chrome.storage.local.get(['currentLevel'], (res) => updateLevelUI(res.currentLevel || 1));
            }, 1000);
        });
    }

    // Level Progression Logic
    function updateLevelUI(level) {
        const randomizeBtn = document.getElementById('randomizeBtn');
        const taskBtn1 = document.getElementById('tasksBtn');
        const taskBtn2 = document.getElementById('taskTwoBtn');
        const taskBtn3 = document.getElementById('taskThreeBtn');
        const taskBtn4 = document.getElementById('taskFourBtn');
        
        if (!taskBtn1 || !taskBtn2 || !taskBtn3 || !taskBtn4 || !randomizeBtn) return;

        taskBtn1.disabled = true;
        taskBtn2.disabled = true;
        taskBtn3.disabled = true;
        taskBtn4.disabled = true;
        randomizeBtn.disabled = true;
        
        const panels = ['tasksPanel', 'taskTwoPanel', 'taskThreePanel', 'taskFourPanel'];
        panels.forEach(id => {
            const p = document.getElementById(id);
            if (p) p.style.display = 'none';
        });

        if (level === 0) {
            taskBtn1.disabled = true;
            taskBtn1.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">⏳</span><br>Cooldown...';
            taskBtn2.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Two';
            taskBtn3.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Three';
            taskBtn4.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Four';
            randomizeBtn.innerHTML = '<span class="task-icon" style="font-size: 14px; margin-right: 4px;">🔒</span>Gambling Zone';
        } else if (level === 1) {
            taskBtn1.disabled = false;
            taskBtn1.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔓</span><br>Task One';
            taskBtn2.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Two';
            taskBtn3.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Three';
            taskBtn4.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Four';
            randomizeBtn.innerHTML = '<span class="task-icon" style="font-size: 14px; margin-right: 4px;">🔒</span>Gambling Zone';
        } else if (level === 2) {
            taskBtn2.disabled = false;
            taskBtn1.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task One';
            taskBtn2.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔓</span><br>Task Two';
            taskBtn3.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Three';
            taskBtn4.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Four';
            randomizeBtn.innerHTML = '<span class="task-icon" style="font-size: 14px; margin-right: 4px;">🔒</span>Gambling Zone';
        } else if (level === 3) {
            taskBtn3.disabled = false;
            taskBtn1.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task One';
            taskBtn2.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task Two';
            taskBtn3.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔓</span><br>Task Three';
            taskBtn4.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔒</span><br>Task Four';
            randomizeBtn.innerHTML = '<span class="task-icon" style="font-size: 14px; margin-right: 4px;">🔒</span>Gambling Zone';
        } else if (level === 4) {
            taskBtn4.disabled = false;
            taskBtn1.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task One';
            taskBtn2.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task Two';
            taskBtn3.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task Three';
            taskBtn4.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">🔓</span><br>Task Four';
            randomizeBtn.innerHTML = '<span class="task-icon" style="font-size: 14px; margin-right: 4px;">🔒</span>Gambling Zone';
        } else if (level === 5) {
            randomizeBtn.disabled = false;
            taskBtn1.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task One';
            taskBtn2.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task Two';
            taskBtn3.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task Three';
            taskBtn4.innerHTML = '<span class="task-icon" style="font-size: 16px; margin-bottom: 2px;">✅</span><br>Task Four';
            randomizeBtn.innerHTML = '<span class="task-icon" style="font-size: 14px; margin-right: 4px;">🔓</span>Gambling Zone';
        }
    }

    chrome.storage.local.get(['currentLevel'], (result) => {
        updateLevelUI(result.currentLevel || 1);
    });

    async function fetchLeaderboard(myUserId) {
        try {
            const response = await fetch('http://localhost:3000/leaderboard');
            const top10 = await response.json();

            leaderboardList.innerHTML = ''; // Clear loading text

            if (top10.length === 0) {
                leaderboardList.innerHTML = '<li class="loading">No runners yet. Get moving!</li>';
                return;
            }

            const top5 = top10.slice(0, 5);
            let meRendered = false;

            top5.forEach((user, index) => {
                const li = document.createElement('li');
                const isMe = user.userId === myUserId;
                if (isMe) meRendered = true;
                
                // Format ID for anonymous display (e.g. Runner#abc12)
                const displayId = isMe ? "You" : `Runner#${user.userId.substring(0, 5)}`;
                li.innerHTML = `
                    <span class="rank ${isMe ? 'highlight' : ''}">#${index + 1} ${displayId}</span>
                    <span class="score">${formatLY(user.totalDistance)}</span>
                `;
                leaderboardList.appendChild(li);
            });
            
            // Render my standing if not in top 5
            if (!meRendered) {
                const meInTop10 = top10.findIndex(u => u.userId === myUserId);
                if (meInTop10 !== -1) {
                    const li = document.createElement('li');
                    li.style.marginTop = '4px';
                    li.style.borderTop = '1px dashed #B4B4B4';
                    li.style.paddingTop = '4px';
                    li.innerHTML = `
                        <span class="rank highlight">#${meInTop10 + 1} You</span>
                        <span class="score">${formatLY(top10[meInTop10].totalDistance)}</span>
                    `;
                    leaderboardList.appendChild(li);
                } else {
                    // Fetch from local storage since we aren't in the provided leaderboard
                    chrome.storage.local.get(['totalDistance'], (res) => {
                        const dist = res.totalDistance || 0;
                        const li = document.createElement('li');
                        li.style.marginTop = '4px';
                        li.style.borderTop = '1px dashed #B4B4B4';
                        li.style.paddingTop = '4px';
                        li.innerHTML = `
                            <span class="rank highlight">#? You</span>
                            <span class="score">${formatLY(dist)}</span>
                        `;
                        leaderboardList.appendChild(li);
                    });
                }
            }
            
            if (top10 && top10.length > 0) {
                if (top10[0].userId === myUserId) {
                    isWinner = true;
                } else {
                    isWinner = false;
                }
            }
            
        } catch (err) {
            console.error("Leaderboard fetch error:", err);
            leaderboardList.innerHTML = '<li class="loading">Cannot connect to server. Ensure localhost:3000 is running!</li>';
        }
    }
});
      