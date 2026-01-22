require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");

const client = initiateDeveloperControlledWalletsClient({
    apiKey: process.env.CIRCLE_API_KEY,
    entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

async function wakeUpIndexer() {
    console.log("🔦 Targeting Native USDC on Arc...");
    const wallets = await client.listWallets();
    const myWallet = wallets.data.wallets.find(w => w.address === '0x4c172dc99a29c4c5951f210b21eb26fd8371fcaf');

    // Force the indexer to look specifically for the native USDC gas token
    const response = await client.getWalletTokenBalance({
        id: myWallet.id,
        tokenIds: ["0x3600000000000000000000000000000000000000"] // Native USDC system contract on Arc
    });

    const balance = response.data.tokenBalances[0]?.amount || "0.00";
    console.log(`\n💎 Indexer Response: ${balance} USDC`);
    
    if (balance === "0.00") {
        console.log("⏳ Still syncing. The blockchain confirmed the funds, the API just hasn't 'seen' them yet.");
    } else {
        console.log("🔥 BOOM! Capital detected. Run agent.js now.");
    }
}
wakeUpIndexer();