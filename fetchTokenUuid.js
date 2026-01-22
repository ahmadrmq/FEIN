require('dotenv').config();
const axios = require('axios');

async function getTokenUuid() {
    console.log("🕵️ Querying Circle API for Arc USDC UUID...");
    
    // The native USDC contract on Arc Testnet
    const CONTRACT_ADDRESS = "0x3600000000000000000000000000000000000000"; 
    
    const options = {
        method: 'GET',
        // We use the 'tokens' endpoint to look up metadata by address
        url: `https://api.circle.com/v1/w3s/tokens?blockchain=ARC-TESTNET&address=${CONTRACT_ADDRESS}`,
        headers: {
            'Authorization': `Bearer ${process.env.CIRCLE_API_KEY}`,
            'Content-Type': 'application/json'
        }
    };

    try {
        const response = await axios.request(options);
        const token = response.data.data.tokens.find(t => t.tokenAddress.toLowerCase() === CONTRACT_ADDRESS.toLowerCase());
        
        if (token) {
            console.log("\n✅ UUID FOUND!");
            console.log("-----------------------------------------");
            console.log("Symbol:", token.symbol);
            console.log("Type:", token.standard);
            console.log("UUID:", token.id); // <--- THIS IS THE KEY
            console.log("-----------------------------------------");
            console.log("👉 Update 'NATIVE_USDC_TOKEN_ID' in agent.js with this UUID.");
        } else {
            console.log("❌ Token not found in API index yet.");
        }
    } catch (error) {
        console.error("❌ Request Failed:", error.response ? error.response.data : error.message);
    }
}

getTokenUuid();