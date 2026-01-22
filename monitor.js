require('dotenv').config();
const axios = require('axios');

// The Arc Testnet USDC Contract we are waiting for
const CONTRACT_ADDRESS = "0x3600000000000000000000000000000000000000"; 

async function watchtower() {
    console.log("🔭 FEIN WATCHTOWER ACTIVE");
    console.log("   Target: Arc Testnet USDC Indexer");
    console.log("   Status: Scanning every 30s...\n");

    const options = {
        method: 'GET',
        url: `https://api.circle.com/v1/w3s/tokens?blockchain=ARC-TESTNET&address=${CONTRACT_ADDRESS}`,
        headers: {
            'Authorization': `Bearer ${process.env.CIRCLE_API_KEY}`,
            'Content-Type': 'application/json'
        }
    };

    let attempts = 0;

    // Infinite Loop
    while (true) {
        attempts++;
        try {
            const response = await axios.request(options);
            const token = response.data.data.tokens.find(t => t.tokenAddress.toLowerCase() === CONTRACT_ADDRESS.toLowerCase());
            
            if (token) {
                // SUCCESS CONDITION
                console.log("\n\n🚨🚨🚨 TARGET ACQUIRED! 🚨🚨🚨");
                console.log("------------------------------------------------");
                console.log("UUID:", token.id);
                console.log("------------------------------------------------");
                
                // Trigger System Beep (Bell)
                process.stdout.write('\x07'); 
                
                console.log("👉 ACTION: Update 'NATIVE_USDC_TOKEN_ID' in agent.js NOW.");
                process.exit(0);
            }
        } catch (error) {
            // Swallow 404/400 errors, they just mean "Not yet"
            process.stdout.write(`\r[Attempt ${attempts}] Indexer Status: Sleeping... 💤`);
        }

        // Wait 30 seconds before next check
        await new Promise(resolve => setTimeout(resolve, 30000));
    }
}

watchtower();