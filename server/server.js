const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

// Initialize Firebase Admin SDK
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// POST /update-distance — accepts absolute total, not a delta
app.post('/update-distance', async (req, res) => {
    const { userId, totalDistance } = req.body;

    if (!userId || typeof totalDistance !== 'number') {
        return res.status(400).json({ error: "Invalid payload" });
    }

    // Reject negative or zero totals
    if (totalDistance <= 0) {
        return res.status(400).json({ error: "Distance must be positive" });
    }

    try {
        const userRef = db.collection('leaderboard').doc(userId);

        // Directly set the absolute total — if a previous batch was lost, this corrects it
        await userRef.set(
            {
                userId: userId,
                totalDistance: totalDistance,
                lastUpdated: admin.firestore.FieldValue.serverTimestamp()
            },
            { merge: true }
        );

        console.log(`[Firestore] Set user ${userId} total to ${Math.round(totalDistance)} px.`);
        res.json({ success: true, totalDistance });
    } catch (error) {
        console.error('[Firestore] Error updating distance:', error);
        res.status(500).json({ error: 'Failed to update distance' });
    }
});

// GET /leaderboard
app.get('/leaderboard', async (req, res) => {
    try {
        const snapshot = await db.collection('leaderboard')
            .orderBy('totalDistance', 'desc')
            .limit(10)
            .get();

        const top10 = snapshot.docs.map(doc => {
            const data = doc.data();
            return { userId: data.userId, totalDistance: data.totalDistance };
        });

        res.json(top10);
    } catch (error) {
        console.error('[Firestore] Error fetching leaderboard:', error);
        res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }
});

// --- HARD MODE EYE TRACKING ---
let pythonProcess = null;
let eyeContact = false;

app.post('/hard-mode', (req, res) => {
    const { enabled } = req.body;
    
    if (enabled) {
        if (!pythonProcess) {
            eyeContact = false;
            // Spawn facedetector.py from the parent directory
            pythonProcess = spawn('python', ['../facedetector.py']);
            
            pythonProcess.stdout.on('data', (data) => {
                const output = data.toString().toLowerCase();
                // Update keyword matching to avoid matching 'contact' on both True and False outputs
                if (output.includes('yes') || output.includes('detected')) {
                    eyeContact = true;
                } else if (output.includes('no') || output.includes('none')) {
                    eyeContact = false;
                }
            });
            
            pythonProcess.stderr.on('data', (data) => {
                console.error(`[Face Detector Error] ${data}`);
            });
            
            pythonProcess.on('close', (code) => {
                console.log(`[Face Detector] Process exited with code ${code}`);
                pythonProcess = null;
                eyeContact = false;
            });
            
            console.log("🎮 Hard Mode enabled - Face Detector started.");
        }
    } else {
        if (pythonProcess) {
            pythonProcess.kill();
            pythonProcess = null;
            eyeContact = false;
            console.log("🛑 Hard Mode disabled - Face Detector stopped.");
        }
    }
    
    res.json({ success: true, enabled });
});

app.get('/eye-status', (req, res) => {
    res.json({ eyeContact });
});
// ------------------------------

app.listen(PORT, () => {
    console.log(`🏃 Mouse Marathon Server running on http://localhost:${PORT}`);
    console.log('Connected to Firebase Firestore for persistent global leaderboard.');
});
        