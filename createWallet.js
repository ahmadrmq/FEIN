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
    // THE FIX: Using the 'ARC' identifier
    const wallets = await client.createWallets({
      accountType: "SCA", 
      blockchains: ["MATIC-AMOY"],
      count: 1,
      walletSetId: walletSetId
    });

    const agentAddress = wallets.data.wallets[0].address;
    console.log("\n🔥 FEIN AGENT IS LIVE!");
    console.log("-----------------------------------------");
    console.log("WALLET ADDRESS:", agentAddress);
    console.log("NETWORK: Arc Testnet");
    console.log("-----------------------------------------");
    console.log("Copy this address! You'll need it for the faucet next.");

  } catch (error) {
    console.error("❌ Wallet Creation Failed!");
    console.error(JSON.stringify(error.response?.data, null, 2) || error.message);
  }
}
setupAgent();