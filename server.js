require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { runFeinAgent, getBalance, confirmTransaction, processGatewayIntent } = require('./agent');

const app = express();
app.use(cors());
app.use(express.json());

// Treasury polling endpoint
app.get('/api/treasury', async (req, res) => {
    const balance = await getBalance();
    res.json({ balance });
});


// Store active clients for SSE
let clients = [];

// SSE Endpoint
app.get('/api/agent/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const clientId = Date.now();
    const newClient = {
        id: clientId,
        res
    };
    clients.push(newClient);

    req.on('close', () => {
        clients = clients.filter(c => c.id !== clientId);
    });
});

// Helper to broadcast events to all connected clients
const broadcast = (type, data) => {
    clients.forEach(client => {
        client.res.write(`data: ${JSON.stringify({ type, data })}\n\n`);
    });
};

// Trigger Agent
app.post('/api/agent/run', async (req, res) => {
    const { prompt } = req.body;

    // Respond immediately to acknowledge receipt
    res.json({ status: 'started' });

    // Run agent asynchronously and stream updates
    try {
        await runFeinAgent(prompt, broadcast);
    } catch (error) {
        broadcast('error', error.message);
    }
});

app.post('/api/gateway/intent', async (req, res) => {
    const { agentId, intent } = req.body;
    const result = await processGatewayIntent(agentId, intent);
    res.json(result);
});

// Panic Button Endpoint
app.post('/api/freeze', (req, res) => {
    const { frozen } = req.body; // Expects true/false
    const { toggleFreeze } = require('./agent');
    const newState = toggleFreeze(frozen);
    console.log(`[ADMIN] Treasury Frozen State: ${newState}`);
    res.json({ success: true, frozen: newState });
});

// Confirmation Endpoint
app.post('/api/agent/confirm', (req, res) => {
    const { id, approved } = req.body; // { id: "clk_...", approved: true/false }
    console.log(`Received confirmation for ${id}: ${approved}`);
    confirmTransaction(id, approved);
    res.json({ status: "Signal sent" });
});

const PORT = process.env.PORT || 3001; // Allow environment variable for PORT
const path = require('path');

// Serve static files from the React frontend app
app.use(express.static(path.join(__dirname, 'frontend/dist')));

// Anything that doesn't match the above routes, send back index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend/dist/index.html'));
});

app.listen(PORT, () => {
    console.log(`FEIN Backend running on http://localhost:${PORT}`);
});
