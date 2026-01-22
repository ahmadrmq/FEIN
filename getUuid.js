require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");

const client = initiateDeveloperControlledWalletsClient({
    apiKey: process.env.CIRCLE_API_KEY,
    entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

async function huntForUuid() {
    const WALLET_ID = "26fc33eb-030c-5fb3-9ece-660efd5a4aba";
    console.log("📡 Scanning Circle Indexer for USDC UUID...");

    // Loop until the API sees the money
    while (true) {
        const res = await client.getWalletTokenBalance({ id: WALLET_ID });
        const balances = res.data.tokenBalances;

        if (balances && balances.length > 0) {
            console.log("\n🔥 MATCH FOUND!");
            const usdc = balances[0]; // Assuming the first token is the one we want
            console.log("---------------------------------------------------");
            console.log("TOKEN NAME:  ", usdc.token.name);
            console.log("BALANCE:     ", usdc.amount);
            console.log("✅ UUID:      ", usdc.token.id); // <--- THIS IS WHAT WE NEED
            console.log("---------------------------------------------------");
            console.log("👉 Copy that UUID into your agent.js immediately.");
            break;
        } else {
            process.stdout.write("."); // heartbeat
            // Poke the indexer to wake it up
            await client.listTransactions({ walletIds: [WALLET_ID] });
            await new Promise(r => setTimeout(r, 5000));
        }
    }
}
huntForUuid();