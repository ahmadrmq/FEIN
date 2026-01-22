require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");
const client = initiateDeveloperControlledWalletsClient({ 
    apiKey: process.env.CIRCLE_API_KEY, 
    entitySecret: process.env.CIRCLE_ENTITY_SECRET 
});

async function forceSync() {
    console.log("🔄 Force-syncing your Arc treasury...");
    const wallets = await client.listWallets();
    const myWallet = wallets.data.wallets.find(w => w.address === '0x4c172dc99a29c4c5951f210b21eb26fd8371fcaf');
    
    // This call forces the indexer to look at your address's history
    await client.listTransactions({ walletIds: [myWallet.id] });
    console.log("✅ Indexer poked. Check balance again in 10 seconds.");
}
forceSync();