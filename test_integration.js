const http = require('http');

function postRequest(path, data) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3001,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(JSON.stringify(data)),
            },
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
        });

        req.on('error', (e) => reject(e));
        req.write(JSON.stringify(data));
        req.end();
    });
}

async function testEndpoints() {
    console.log("Waiting for server to start...");
    await new Promise(r => setTimeout(r, 2000));

    console.log("\n=== TEST 1: Gateway API (Valid) ===");
    try {
        const res = await postRequest('/api/gateway/intent', {
            agentId: "PayrollAgent",
            intent: { action: "transfer", recipient: "0xD4c0B787aA2ff9Eb751Bb515c877EbBF2Daddaae", amount: "100" }
        });
        console.log("Status:", res.status);
        console.log("Body:", res.body);
    } catch (e) {
        console.error("Test 1 Failed:", e.message);
    }

    console.log("\n=== TEST 2: Gateway API (Unauthorized) ===");
    try {
        const res = await postRequest('/api/gateway/intent', {
            agentId: "UnknownAgent",
            intent: { action: "transfer" }
        });
        console.log("Status:", res.status);
        console.log("Body:", res.body);
    } catch (e) {
        console.error("Test 2 Failed:", e.message);
    }
}

testEndpoints();
