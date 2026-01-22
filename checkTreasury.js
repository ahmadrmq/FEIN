require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");

const client = initiateDeveloperControlledWalletsClient({
    apiKey: process.env.CIRCLE_API_KEY,
    entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

async function verifyFunds() {
    try {
        // 1. Find our FEIN wallet
        const wallets = await client.listWallets();
        const agentWallet = wallets.data.wallets.find(w => w.address.toLowerCase() === '0x4c172dc99a29c4c5951f210b21eb26fd8371fcaf');

        if (!agentWallet) {
            console.log("❌ Wallet not found in your Circle account.");
            return;
        }

        // 2. Fetch the USDC balance on Arc
        const response = await client.getWalletTokenBalance({
            id: agentWallet.id
        });

        console.log("\n💰 FEIN AGENT TREASURY REPORT");
        console.log("-----------------------------------------");
        console.log(`ADDRESS: ${agentWallet.address}`);
        
        const balances = response.data.tokenBalances;
        if (balances.length === 0) {
            console.log("BALANCE: 0.00 USDC (Wait 30 seconds for the chain to sync...)");
        } else {
            balances.forEach(token => {
                console.log(`BALANCE: ${token.amount} ${token.token.symbol}`);
            });
        }
        console.log("-----------------------------------------");
    } catch (error) {
        console.error("❌ Error fetching balance:", error.message);
    }
}
verifyFunds();