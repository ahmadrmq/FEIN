require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");

const client = initiateDeveloperControlledWalletsClient({
    apiKey: process.env.CIRCLE_API_KEY,
    entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

async function findMyId() {
    try {
        const response = await client.listWallets();
        const myWallet = response.data.wallets.find(w => 
            w.address.toLowerCase() === '0x4c172dc99a29c4c5951f210b21eb26fd8371fcaf'
        );

        if (myWallet) {
            console.log("\n✅ WALLET FOUND!");
            console.log("-----------------------------------------");
            console.log("ADDRESS:", myWallet.address);
            console.log("WALLET ID (UUID):", myWallet.id);
            console.log("-----------------------------------------");
            console.log("Use this UUID in your balance checks!");
        } else {
            console.log("❌ Wallet address not found in this account.");
        }
    } catch (error) {
        console.error("Error:", error.message);
    }
}
findMyId();