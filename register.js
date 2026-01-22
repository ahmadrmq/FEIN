require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

async function setupAgent() {
  try {
    console.log("🏗️ Creating Wallet Set...");
    const walletSet = await client.createWalletSet({ name: "FEIN Agent Treasury" });
    const walletSetId = walletSet.data.walletSet.id;

    console.log("🪙 Deploying SCA Wallet on Arc Testnet...");
    // OFFICIAL IDENTIFIER: Must be 'ARC-TESTNET'
    const wallets = await client.createWallets({
      accountType: "SCA", 
      blockchains: ["ARC"],
      count: 1,
      walletSetId: walletSetId
    });

    const agentAddress = wallets.data.wallets[0].address;
    console.log("\n🔥 FEIN AGENT IS LIVE!");
    console.log("-----------------------------------------");
    console.log("WALLET ADDRESS:", agentAddress);
    console.log("NETWORK: Arc Testnet (Chain ID 5042002)");
    console.log("-----------------------------------------");
    console.log("Copy this address! You need it for the faucet.");

  } catch (error) {
    console.error("❌ Wallet Creation Failed:", JSON.stringify(error.response?.data, null, 2) || error.message);
  }
}
setupAgent();